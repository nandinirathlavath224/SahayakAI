require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
  try {
    const documents = [
      "Student's Aadhaar card or Aadhaar enrolment details (mandatory)",
      "Caste certificate issued through MeeSeva (where applicable to the scholarship category)",
      "Income certificate issued through MeeSeva after 01-04-2025 (where applicable)",
      "Student's bank passbook first page showing name, account number and IFSC (not required for EBC students under current instructions)",
      "Study/Bonafide certificates covering the last seven consecutive years of study (where required)",
      "Latest passport-size photograph (mandatory)",
      "SSC hall-ticket number, year of passing and type of pass (required for fresh registration)",
      "Student's mobile number (for OTP; a family member's number may also be used)",
      "CET allotment order (conditional: for students admitted through a Common Entrance Test)",
      "SADAREM/disability certificate (conditional: where disability-related eligibility is claimed)",
      "Occupation certificate (conditional: for applicants under the unclean and hazardous occupation component, issued by the competent authority)"
    ].join("; ");

    const result = await pool.query(
      `UPDATE schemes
       SET documents_required = $1
       WHERE id = $2 AND name = $3
       RETURNING id, name, documents_required`,
      [documents, 17, "Telangana Pre-Matric Scholarships"]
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
