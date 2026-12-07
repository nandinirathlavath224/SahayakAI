const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");

const rootEnvPath = path.join(__dirname, "../../.env.local");
dotenv.config({ path: rootEnvPath });

const pool = require("./db");

async function createLeadershipSchemesTable() {
  try {
    console.log("Starting Leadership Schemes database migration...");

    const schemaPath = path.join(
      __dirname,
      "../data/leadership_schemes.sql"
    );

    const schemaSQL = fs.readFileSync(schemaPath, "utf8");

    await pool.query(schemaSQL);

    console.log("Leadership Schemes table created successfully!");

    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      AND table_name = 'leadership_schemes'
    `);

    if (result.rows.length > 0) {
      console.log("Verified: leadership_schemes table exists.");
    } else {
      console.log("Warning: table verification failed.");
    }
  } catch (error) {
    console.error("Migration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

createLeadershipSchemesTable();