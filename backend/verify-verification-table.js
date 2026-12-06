require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function verifyTable() {
  try {
    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'application_verification_history'
    `);

    console.log("Table verification result:");
    console.log(result.rows);

  } catch (error) {
    console.error("Verification failed:", error.message);

  } finally {
    await pool.end();
  }
}

verifyTable();