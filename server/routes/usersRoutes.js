const express = require("express");

const router = express.Router();
const connection = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/profile", authMiddleware, (req, res) => {
  return res.status(200).json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});

router.post("/register", (req, res) => {
  const { name, email, password } = req.body;

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      message: "Name, email and password are required",
    });
  }

  const cleanName = name.trim();
  const cleanEmail = email.trim();

  if (!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
    return res.status(400).json({
      message: "Invalid email format",
    });
  }

  if (password.length < 8) {
    return res.status(400).json({
      message: "Password must be at least 8 characters long",
    });
  }

  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) {
      return res.status(500).json({
        message: "Password hashing failed",
      });
    }

    const query = "INSERT INTO users(name,email,password) VALUES (?,?,?)";

    connection.query(
      query,
      [cleanName, cleanEmail, hashedPassword],
      (err, result) => {
        if (err) {
          if (err.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
              message: "Email already registered",
            });
          }
          return res.status(500).json({
            message: "User registration failed",
          });
        }
        return res.status(201).json({
          message: "User registered successfully",
          user: {
            id: result.insertId,
            name: cleanName,
            email: cleanEmail,
          },
        });
      },
    );
  });
});

router.post("/login", (req, res) => {
  const { email, password } = req.body;

  if (
    typeof email !== "string" ||
    !email.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      message: "Email and password are required",
    });
  }
  const cleanEmail = email.trim();
  const query = "SELECT * FROM users WHERE email = ?";

  connection.query(query, [cleanEmail], (err, result) => {
    if (err) {
      return res.status(500).json({
        message: "Login failed",
      });
    }
    if (result.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const user = result[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        return res.status(500).json({
          message: "Password verification failed",
        });
      }

      if (!isMatch) {
        return res.status(401).json({
          message: "Invalid email or password",
        });
      }

      const accessToken = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: "1h",
      });

      const refreshToken = jwt.sign(
        { id: user.id },
        process.env.REFRESH_SECRET,
        { expiresIn: "7d" },
      );

      bcrypt.hash(refreshToken, 10, (err, tokenHash) => {
        if (err) {
          return res.status(500).json({
            message: "Refresh Token hashing failed",
          });
        }

        const insertQuery = `INSERT INTO refresh_tokens(user_id,token_hash,expires_at) VALUES (?,?,?)`;
        const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

        connection.query(
          insertQuery,
          [user.id, tokenHash, expiresAt],
          (err, result) => {
            if (err) {
              return res.status(500).json({
                message: "Database Error",
              });
            }

            res.cookie("accessToken", accessToken, {
              httpOnly: true,
              secure: false,
              sameSite: "lax",
              maxAge: 60 * 60 * 1000,
            });

            res.cookie("refreshToken", refreshToken, {
              httpOnly: true,
              secure: false,
              sameSite: "lax",
              maxAge: 7 * 24 * 60 * 60 * 1000,
            });

            return res.status(200).json({
              message: "Login successful",
              user: {
                id: user.id,
                name: user.name,
                email: user.email,
              },
            });
          },
        );
      });
    });
  });
});

router.post("/refresh", (req, res) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({
      message: "Refresh token required",
    });
  }

  try {
    const decoded = jwt.verify(refreshToken, process.env.REFRESH_SECRET);
    const searchQuery = `SELECT * FROM refresh_tokens WHERE user_id = ?`;

    connection.query(searchQuery, [decoded.id], (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database Error",
        });
      }

      if (result.length === 0) {
        return res.status(401).json({
          message: "Refresh Token not found",
        });
      }

      const user = result[0];

      bcrypt.compare(refreshToken, user.token_hash, (err, isMatch) => {
        if (err) {
          return res.status(500).json({
            message: "Refresh token verification failed",
          });
        }
        if (!isMatch) {
          return res.status(401).json({
            message: "Invalid refresh token",
          });
        }

        if(new Date(user.expires_at) <= new Date()) {
            return res.status(401).json({
                message: "Refresh Token expired"
            });
        }

        const newAccessToken = jwt.sign(
          { id: decoded.id },
          process.env.JWT_SECRET,
          { expiresIn: "15m" },
        );

        res.cookie("accessToken", newAccessToken, {
          httpOnly: true,
          secure: false,
          sameSite: "lax",
          maxAge: 15 * 60 * 1000,
        });

        return res.status(200).json({
          message: "Access token refreshed successfully",
        });
      });
    });
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired refresh token",
    });
  }
});

module.exports = router;
