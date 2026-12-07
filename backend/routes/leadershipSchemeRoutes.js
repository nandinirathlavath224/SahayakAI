const express = require("express");

const {
  getLeadershipSchemes,
  getLeadershipSchemeById
} = require("../controllers/leadershipSchemeController");

const router = express.Router();

// Get all leadership schemes or filter by government
router.get("/", getLeadershipSchemes);

// Get individual scheme details
router.get("/:id", getLeadershipSchemeById);

module.exports = router;