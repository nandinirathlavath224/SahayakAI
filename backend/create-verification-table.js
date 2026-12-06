require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});
const pool = require("./config/db");

const createVerificationTable = async () => {
  try {
    console.log("Connecting to Neon PostgreSQL...");

    await pool.query(`
      CREATE TABLE IF NOT EXISTS application_verification_history (
        id BIGSERIAL PRIMARY KEY,

        application_id BIGINT NOT NULL
          REFERENCES applications(id) ON DELETE CASCADE,

        checked_status VARCHAR(50) NOT NULL,

        verification_method VARCHAR(30) NOT NULL
          DEFAULT 'manual'
          CHECK (verification_method IN ('manual', 'official_api')),

        verification_source TEXT,

        verification_result VARCHAR(30) NOT NULL
          DEFAULT 'manually_recorded'
          CHECK (verification_result IN (
            'manually_recorded',
            'officially_verified'
          )),

        checked_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,

        notes TEXT
      );
    `);

    await pool.query(`
      CREATE INDEX IF NOT EXISTS idx_application_verification_history
      ON application_verification_history(application_id);
    `);

    console.log("Verification history table created successfully!");

  } catch (error) {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;

  } finally {
    await pool.end();
  }
};

createVerificationTable();