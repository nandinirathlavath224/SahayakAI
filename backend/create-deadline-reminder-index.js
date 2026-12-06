const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function createIndex() {
  try {
    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS
      idx_deadline_notification_dedupe
      ON notifications (application_id, title, message)
      WHERE notification_type = 'deadline_reminder'
        AND application_id IS NOT NULL
    `);

    console.log("SUCCESS: Deadline reminder duplicate protection enabled.");
  } catch (error) {
    console.error("Database error:", error.message);
  } finally {
    await pool.end();
  }
}

createIndex();