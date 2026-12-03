
const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");
const { getDashboardStats } = require("../controllers/dashboardController");
    
// Route protégée du Dashboard
router.get("/stats", authMiddleware, getDashboardStats);

module.exports = router;
