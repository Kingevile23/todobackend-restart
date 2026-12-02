
const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const auth = require("../middleware/auth");
const {
    getProfile,
    updateProfile
} = require("../controllers/profileController");

// Routes protégées
router.get("/", auth, getProfile);
router.put("/", auth, updateProfile);

module.exports = router;
