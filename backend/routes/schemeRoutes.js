const express = require("express");

const {
  getSchemes,
  getSchemeById,
  matchSchemes
} = require("../controllers/schemeController");

const router = express.Router();

// Match applicant profile against available scheme criteria.
router.post("/match", matchSchemes);

// Get all schemes with search and filters.
router.get("/", getSchemes);

// Get individual scheme details.
router.get("/:id", getSchemeById);

module.exports = router;