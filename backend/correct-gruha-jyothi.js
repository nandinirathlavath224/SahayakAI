require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function correctGruhaJyothiChecklist() {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    const result = await client.query(
      `SELECT id, document_name, is_completed
       FROM application_documents
       WHERE application_id = 7
       ORDER BY id
       FOR UPDATE`
    );

    const expectedIds = ["29", "30", "31", "32", "33", "34", "35", "36"];
    const actualIds = result.rows.map(row => String(row.id));

    if (
      JSON.stringify(actualIds) !== JSON.stringify(expectedIds) ||
      result.rows.some(row => row.is_completed !== false)
    ) {
      throw new Error(
        "Safety check failed. Database records differ from the inspected records."
      );
    }

    await client.query(
      `UPDATE application_documents
       SET document_name = $1
       WHERE id = 33 AND application_id = 7`,
      [
        "Alternative government-issued photo identity proof (conditional: accepted with Aadhaar enrolment slip until Aadhaar is assigned, as permitted by the government notification)"
      ]
    );

    await client.query(
      `UPDATE application_documents
       SET document_name = $1
       WHERE id = 35 AND application_id = 7`,
      [
        "Mobile number (for application communication and verification, where required)"
      ]
    );

    await client.query(
      `DELETE FROM application_documents
       WHERE application_id = 7 AND id IN (34, 36)`
    );

    const verification = await client.query(
      `SELECT id, document_name, is_completed
       FROM application_documents
       WHERE application_id = 7
       ORDER BY id`
    );

    if (verification.rows.length !== 6) {
      throw new Error("Verification failed. Expected exactly six documents.");
    }

    await client.query("COMMIT");

    console.log("\nGruha Jyothi checklist corrected successfully!");
    console.table(verification.rows);

  } catch (error) {
    await client.query("ROLLBACK");
    console.error("\nCorrection cancelled. Transaction rolled back.");
    console.error(error.message);
  } finally {
    client.release();
    await pool.end();
  }
}

correctGruhaJyothiChecklist();
