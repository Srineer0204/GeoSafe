const express = require("express");
const router = express.Router();
const connection = require("../config/db");
const authMiddleware = require("../middleware/authMiddleware");

router.use(authMiddleware);

router.post("/", (req, res) => {
  const userId = req.user.id;

  if(!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
    return res.status(400).json({
      message: "Request body must be a JSON object",
    });
  }

  const origin = req.body.origin?.trim();
  const destination = req.body.destination?.trim();

  if (!origin || !destination) {
    return res.status(400).json({
      message: "Origin and destination are required",
    });
  }

  const sql = "INSERT INTO shipments (origin,destination,user_id) VALUES (?, ?, ?)";
  
  connection.query(sql,[origin,destination,userId], (err,results) => {
    if(err) {
      console.error("Error creating shipment:", err.message);
      return res.status(500).json({
        message: "Failed to create shipment",
      });
    }
    res.status(201).json({
      message:"Shipment created succesfully",
      shipment: {
        id: results.insertId,
        origin,
        destination
      },
    });
  });
});

router.get("/", (req,res) => {
  const userId = req.user.id;

  const sql = "SELECT id,origin,destination FROM shipments WHERE user_id = ? ORDER BY id DESC";
  
  connection.query(sql,[userId], (err,results) => {
    if(err) {
      console.error("Error fetching shipments: ", err.message);

      return res.status(500).json({
        message: "Failed to fetch shipments"
      });
    }

    res.status(200).json({
      shipments: results
    });
  });
});


module.exports = router;