import React, { useEffect, useState } from "react";
import "./NotificationBell.css";
import API_URL from "../config";

const NOTIFICATION_API = `${API_URL}/notifications`;

function NotificationBell() {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getToken = () => localStorage.getItem("sahayakToken");

  const fetchNotifications = async () => {
    const token = getToken();

    if (!token) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to load notifications.");
      }

      setNotifications(data.notifications || []);
      setUnreadCount(data.unreadCount || 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();

    const interval = setInterval(fetchNotifications, 30000);

    return () => clearInterval(interval);
  }, []);

  const markAsRead = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}/read`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to mark as read.");
      }

      await fetchNotifications();
    } catch (err) {
      setError(err.message);
    }
  };

  const markAllAsRead = async () => {
    try {
      const response = await fetch(`${API_URL}/read-all`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update notifications.");
      }

      await fetchNotifications();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteNotification = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete notification.");
      }

      await fetchNotifications();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="notification-container">
      <button
        className="notification-bell"
        onClick={() => {
          setIsOpen(!isOpen);
          setError("");
          if (!isOpen) fetchNotifications();
        }}
        aria-label="Notifications"
        aria-expanded={isOpen}
      >
        <span className="bell-icon">🔔</span>

        {unreadCount > 0 && (
          <span className="notification-badge">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div className="notification-panel">
          <div className="notification-header">
            <div>
              <h3>Notifications</h3>
              <p>{unreadCount} unread messages</p>
            </div>

            <button
              className="notification-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close notifications"
            >
              ×
            </button>
          </div>

          {unreadCount > 0 && (
            <button
              className="mark-all-read"
              onClick={markAllAsRead}
            >
              Mark all as read
            </button>
          )}

          {error && (
            <p className="notification-error">{error}</p>
          )}

          <div className="notification-list">
            {loading && notifications.length === 0 ? (
              <p className="notification-empty">Loading notifications...</p>
            ) : notifications.length === 0 ? (
              <div className="notification-empty">
                <span>🔔</span>
                <p>No notifications yet.</p>
              </div>
            ) : (
              notifications.map((item) => (
                <div
                  key={item.id}
                  className={`notification-item ${
                    item.is_read ? "read" : "unread"
                  }`}
                >
                  <div className="notification-item-content">
                    <h4>{item.title}</h4>

                    <p>{item.message}</p>

                    <small>
                      {new Date(item.created_at).toLocaleString()}
                    </small>
                  </div>

                  <div className="notification-item-actions">
                    {!item.is_read && (
                      <button
                        onClick={() => markAsRead(item.id)}
                        title="Mark as read"
                      >
                        ✓
                      </button>
                    )}

                    <button
                      onClick={() => deleteNotification(item.id)}
                      title="Delete notification"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default NotificationBell;