const path = require("path");

const dotenvPath = require.resolve("dotenv", {
  paths: [path.join(__dirname, "backend")]
});

require(dotenvPath).config({
  path: path.join(__dirname, ".env.local")
});

const pool = require("./backend/config/db");

async function inspect() {
  try {
    const result = await pool.query(`
      SELECT
        a.id AS application_id,
        ad.id AS document_id,
        ad.document_name,
        ad.is_completed
      FROM applications a
      JOIN schemes s ON s.id = a.scheme_id
      JOIN application_documents ad
        ON ad.application_id = a.id
      WHERE s.name = 'Aarogya Lakshmi'
      ORDER BY a.id, ad.id
    `);

    console.table(result.rows);
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

inspect();
