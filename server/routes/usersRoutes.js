const express = require("express");

const router = express.Router();
const connection = require("../config/db");

const bcrypt = require("bcrypt");

router.post("/register", (req,res) => {
    const {name,email,password} = req.body;

    if(
        typeof name !== "string" || !name.trim() ||
        typeof email !== "string" || !email.trim() ||
        typeof password !== "string" || !password
    ) {
        return res.status(400).json({
            message: "Name, email and password are required"
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();

    if(!cleanEmail.includes("@") || !cleanEmail.includes(".")) {
        return res.status(400).json({
            message: "Invalid email format"
        });
    }

    if(password.length < 8) {
        return res.status(400).json({
            message: "Password must be at least 8 characters long"
        });
    }

    bcrypt.hash(password,10,(err,hashedPassword) => {
        if(err) {
            return res.status(500).json({
                message: "Password hashing failed"
            });
        }

        const query = "INSERT INTO users(name,email,password) VALUES (?,?,?)";

        connection.query(query,[cleanName,cleanEmail,hashedPassword],(err,result) => {
            if(err) {
                if(err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already registered"
                    });
                }
                return res.status(500).json({
                    message: "User registration failed"
                });
            }
            return res.status(201).json({
                message: "User registered successfully",
                user: {
                    id: result.insertId,
                    name: cleanName,
                    email:cleanEmail,
                }
            });
        });
    });
});

router.post("/login", (req,res) => {
    const {email,password} = req.body;

    if(typeof email !== "string" || !email.trim() ||
       typeof password !== "string" || !password) {
        return res.status(400).json({
            message: "Email and password are required"
        });
    }
    const cleanEmail = email.trim();
    const query = "SELECT * FROM users WHERE email = ?";

    connection.query(query,[cleanEmail], (err,result) => {
        if(err) {
            return res.status(500).json({
                mesasge: "Login failed"
            });
        }
        if(result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = result[0];

        bcrypt.compare(password, user.password,(err,isMatch) => {
            if(err) {
                return res.status(500).json({
                    message: "Password verification failed"
                });
            }

            if(!isMatch) {
                return res.status(401).json({
                    message: "Invalid email or password"
                });
            }

            return res.status(200).json({
                message: "Login successful",
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email
                }
            });
        });
    });
});

module.exports = router;