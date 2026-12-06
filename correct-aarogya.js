const path = require("path");

const dotenvPath = require.resolve("dotenv", {
  paths: [path.join(__dirname, "backend")]
});

require(dotenvPath).config({
  path: path.join(__dirname, ".env.local")
});

const pool = require("./backend/config/db");

async function correctAarogyaChecklists() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(`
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
        AND a.id IN (4, 6, 8, 9, 10)
      ORDER BY a.id, ad.id
      FOR UPDATE OF ad
    `);

    const expectedIds = [
      ...Array.from({length: 8}, (_, i) => i + 7),
      ...Array.from({length: 8}, (_, i) => i + 21),
      ...Array.from({length: 8}, (_, i) => i + 37),
      ...Array.from({length: 8}, (_, i) => i + 45),
      ...Array.from({length: 8}, (_, i) => i + 53)
    ].map(String);

    const actualIds = result.rows.map(row => String(row.document_id));

    if (
      result.rows.length !== 40 ||
      JSON.stringify(actualIds) !== JSON.stringify(expectedIds) ||
      result.rows.some(row => row.is_completed !== false)
    ) {
      throw new Error(
        "Safety check failed. No checklist entries were deleted."
      );
    }

    const deletion = await client.query(`
      DELETE FROM application_documents
      WHERE application_id IN (4, 6, 8, 9, 10)
        AND id = ANY($1::bigint[])
    `, [expectedIds]);

    if (deletion.rowCount !== 40) {
      throw new Error("Expected exactly 40 deletions. Rolling back.");
    }

    const verification = await client.query(`
      SELECT COUNT(*) AS remaining
      FROM application_documents
      WHERE application_id IN (4, 6, 8, 9, 10)
    `);

    if (Number(verification.rows[0].remaining) !== 0) {
      throw new Error("Verification failed. Rolling back.");
    }

    await client.query("COMMIT");

    console.log("Aarogya Lakshmi correction successful!");
    console.log("Applications preserved: 5");
    console.log("Checklist entries removed: 40");
    console.log("Remaining checklist entries: 0");

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Correction rolled back:", error.message);
  } finally {
    client.release();
    await pool.end();
  }
}

correctAarogyaChecklists();
