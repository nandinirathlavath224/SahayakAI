const path = require("path");

require("dotenv").config({
  path: path.resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function addDeadlineColumn() {
  try {
    await pool.query(`
      ALTER TABLE applications
      ADD COLUMN IF NOT EXISTS application_deadline DATE
    `);

    console.log("SUCCESS: application_deadline column added.");
  } catch (error) {
    console.error("Database error:", error.message);
  } finally {
    await pool.end();
  }
}

addDeadlineColumn();
