require("dotenv").config({
  path: require("path").resolve(__dirname, ".env.local")
});

const pool = require("./backend/config/db");

async function main() {
  try {
    const result = await pool.query(`
      SELECT
        a.id AS application_id,
        s.name AS scheme_name,
        d.id AS document_id,
        d.document_name,
        d.is_completed
      FROM application_documents d
      JOIN applications a ON a.id = d.application_id
      JOIN schemes s ON s.id = a.scheme_id
      ORDER BY a.id, d.id
    `);

    console.table(result.rows);
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();
