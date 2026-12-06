require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
  try {
    const documents = [
      "Government-issued identity proof (as accepted by the State Fisheries Department)",
      "Applicant's bank account details or bank passbook",
      "Recent passport-size photograph (where required by the application)",
      "Detailed Project Report (DPR) or Self-Contained Proposal (SCP), as applicable to the activity",
      "Land ownership records (conditional: for projects requiring land)",
      "Registered lease agreement (conditional: where leased land or a water body is used; minimum lease period depends on the activity)",
      "Bank loan consent or declaration of own investment (where applicable to the project)",
      "Statutory permissions and licences (conditional: where required for the proposed activity)",
      "SC/ST certificate (conditional: where applicable for category-based assistance)",
      "Group, cooperative, SHG or organisation registration documents (conditional: for group or institutional applicants)"
    ].join("; ");

    const result = await pool.query(
      `UPDATE schemes
       SET documents_required = $1
       WHERE id = $2 AND name = $3
       RETURNING id, name, documents_required`,
      [documents, 24, "Pradhan Mantri Matsya Sampada Yojana"]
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
