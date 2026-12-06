const express = require("express");
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile
} = require("../controllers/authController");

const authenticateToken = require("../middleware/authMiddleware");

// Public routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected route
router.get("/profile", authenticateToken, getUserProfile);

module.exports = router;