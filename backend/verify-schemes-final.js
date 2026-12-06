require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total_schemes,
        COUNT(*) FILTER (
          WHERE documents_required IS NULL
          OR TRIM(documents_required) = ''
        ) AS empty_document_lists,
        COUNT(DISTINCT id) AS unique_ids,
        COUNT(DISTINCT name) AS unique_names
      FROM schemes
    `);

    console.log("\nFINAL DATABASE SUMMARY:");
    console.table(result.rows);

    const statuses = await pool.query(`
      SELECT verification_status, COUNT(*) AS scheme_count
      FROM schemes
      GROUP BY verification_status
      ORDER BY verification_status
    `);

    console.log("\nVERIFICATION STATUS SUMMARY:");
    console.table(statuses.rows);

    const missing = await pool.query(`
      SELECT id, name
      FROM schemes
      WHERE documents_required IS NULL
         OR TRIM(documents_required) = ''
      ORDER BY id
    `);

    console.log("\nSCHEMES WITH EMPTY DOCUMENT LISTS:");
    console.table(missing.rows);

  } catch (error) {
    console.error("Audit failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
