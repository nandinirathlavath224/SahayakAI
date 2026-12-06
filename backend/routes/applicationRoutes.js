const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
  getApplications,
  createApplication,
  updateApplicationStatus,
  getApplicationHistory,
  getApplicationDocuments,
  updateApplicationDocument,
  getApplicationVerificationHistory,
  addApplicationVerificationRecord,
  deleteApplication
} = require("../controllers/applicationController");

const {
  updateApplicationDeadline
} = require("../controllers/deadlineController");

// All application routes require login.
router.use(authenticateToken);

// Application routes
router.get("/", getApplications);
router.post("/", createApplication);
// Delete an application
router.delete("/:id", deleteApplication);

// Application history
router.get("/:id/history", getApplicationHistory);

router.get(
  "/:id/verification-history",
  getApplicationVerificationHistory
);

router.post(
  "/:id/verification-history",
  addApplicationVerificationRecord
);

// Document checklist and progress
router.get("/:id/documents", getApplicationDocuments);

router.patch(
  "/:id/documents/:documentId",
  updateApplicationDocument
);

// Application deadline
router.patch(
  "/:id/deadline",
  updateApplicationDeadline
);

// Application status
router.patch("/:id/status", updateApplicationStatus);

module.exports = router;