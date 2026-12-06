require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
  try {
    const documents = [
      "Aadhaar card (required for farmer identification and registration)",
      "Land ownership records such as Farmer 1B document or other accepted land records",
      "Ration card or other accepted photo identity proof",
      "Recent farmer photograph",
      "Caste certificate (conditional: for SC/ST/BC farmers, where applicable under Telangana registration instructions)",
      "Soil and water analysis report (conditional: for cultivation-related components where required)",
      "Consent letter from other shareholders of the water source (conditional: where the water source is jointly owned)",
      "Aadhaar-seeded, DBT-enabled bank account details (where financial assistance is transferred directly)",
      "Survey number, land extent and crop details (required information for applicable land-based interventions)"
    ].join("; ");

    const result = await pool.query(
      `UPDATE schemes
       SET documents_required = $1
       WHERE id = $2 AND name = $3
       RETURNING id, name, documents_required`,
      [documents, 23, "Pradhan Mantri Krishi Sinchai Yojana"]
    );

    console.log("UPDATED SCHEME:");
    console.table(result.rows);

    if (result.rowCount === 0) {
      console.log("No matching scheme found. No record was updated.");
    }
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
