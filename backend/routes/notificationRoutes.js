const express = require("express");
const router = express.Router();

const authenticateToken = require("../middleware/authMiddleware");

const {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification
} = require("../controllers/notificationController");

// Protect all notification routes
router.use(authenticateToken);

// Get notifications
router.get("/", getNotifications);

// Mark all as read
router.patch("/read-all", markAllNotificationsAsRead);

// Mark one notification as read
router.patch("/:id/read", markNotificationAsRead);

// Delete notification
router.delete("/:id", deleteNotification);

module.exports = router;