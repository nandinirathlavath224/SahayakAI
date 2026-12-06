const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

const createNotificationsTable = async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS notifications (
        id BIGSERIAL PRIMARY KEY,

        user_id BIGINT NOT NULL
          REFERENCES users(id) ON DELETE CASCADE,

        application_id BIGINT
          REFERENCES applications(id) ON DELETE CASCADE,

        notification_type VARCHAR(40) NOT NULL
          CHECK (notification_type IN (
            'status_update',
            'missing_document',
            'deadline_reminder',
            'system'
          )),

        title VARCHAR(200) NOT NULL,

        message TEXT NOT NULL,

        is_read BOOLEAN DEFAULT FALSE,

        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      );

      CREATE INDEX IF NOT EXISTS idx_notifications_user
      ON notifications(user_id);

      CREATE INDEX IF NOT EXISTS idx_notifications_unread
      ON notifications(user_id, is_read);

      CREATE INDEX IF NOT EXISTS idx_notifications_created
      ON notifications(created_at DESC);
    `);

    console.log("Notifications table created successfully!");

  } catch (error) {
    console.error("Notification table creation failed:", error.message);

  } finally {
    await pool.end();
  }
};

createNotificationsTable();