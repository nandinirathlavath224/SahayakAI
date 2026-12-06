const pool = require("../config/db");

// 1. Get all notifications and unread count
const getNotifications = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
        id,
        application_id,
        notification_type,
        title,
        message,
        is_read,
        created_at
       FROM notifications
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [userId]
    );

    const unreadResult = await pool.query(
      `SELECT COUNT(*) AS unread_count
       FROM notifications
       WHERE user_id = $1 AND is_read = FALSE`,
      [userId]
    );

    res.status(200).json({
      success: true,
      notifications: result.rows,
      unreadCount: Number(unreadResult.rows[0].unread_count)
    });

  } catch (error) {
    console.error("Get notifications error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve notifications."
    });
  }
};


// 2. Mark one notification as read
const markNotificationAsRead = async (req, res) => {
  try {
    const userId = req.user.id;
    const notificationId = Number(req.params.id);

    if (!Number.isInteger(notificationId) || notificationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification ID."
      });
    }

    const result = await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE id = $1 AND user_id = $2
       RETURNING *`,
      [notificationId, userId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Notification not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification marked as read."
    });

  } catch (error) {
    console.error("Mark notification error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update notification."
    });
  }
};


// 3. Mark all notifications as read
const markAllNotificationsAsRead = async (req, res) => {
  try {
    await pool.query(
      `UPDATE notifications
       SET is_read = TRUE
       WHERE user_id = $1 AND is_read = FALSE`,
      [req.user.id]
    );

    res.status(200).json({
      success: true,
      message: "All notifications marked as read."
    });

  } catch (error) {
    console.error("Mark all notifications error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update notifications."
    });
  }
};


// 4. Delete one notification
const deleteNotification = async (req, res) => {
  try {
    const notificationId = Number(req.params.id);

    if (!Number.isInteger(notificationId) || notificationId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid notification ID."
      });
    }

    const result = await pool.query(
      `DELETE FROM notifications
       WHERE id = $1 AND user_id = $2
       RETURNING id`,
      [notificationId, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Notification not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Notification deleted successfully."
    });

  } catch (error) {
    console.error("Delete notification error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to delete notification."
    });
  }
};


module.exports = {
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification
};