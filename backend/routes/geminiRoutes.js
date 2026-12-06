const express = require("express");
const router = express.Router();

const {
  testGemini,
  findSchemes
} = require("../controllers/geminiController");

const {
  chatAssistant
} = require("../controllers/chatController");

// Test Gemini connection
router.get("/test", testGemini);

// AI Scheme Finder
router.post("/scheme-finder", findSchemes);

// AI Chat Assistant
router.post("/chat", chatAssistant);

module.exports = router;