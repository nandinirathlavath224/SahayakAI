const path = require("path");
const dotenv = require("dotenv");

// Load the same environment variables as the main backend.
dotenv.config({
  path: path.resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function checkEligibilityData() {
  try {
    console.log("Checking Neon eligibility data...\n");

    const result = await pool.query(`
      SELECT
        s.id AS scheme_id,
        s.name AS scheme_name,
        COUNT(se.id) AS eligibility_count
      FROM schemes s
      LEFT JOIN scheme_eligibility se
        ON s.id = se.scheme_id
      GROUP BY s.id, s.name
      ORDER BY s.id;
    `);

    console.table(result.rows);

    const summary = await pool.query(`
      SELECT
        COUNT(*) AS total_criteria,
        COUNT(DISTINCT scheme_id) AS schemes_with_criteria,
        COUNT(*) FILTER (
          WHERE source_reference IS NOT NULL
          AND TRIM(source_reference) <> ''
        ) AS criteria_with_sources
      FROM scheme_eligibility;
    `);

    console.log("\nEligibility Summary:");
    console.table(summary.rows);

  } catch (error) {
    console.error("Database inspection error:", error.message);
  } finally {
    await pool.end();
  }
}

checkEligibilityData();