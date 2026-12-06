require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
  try {
    const documents = [
      "Caste or community certificate issued through MeeSeva (mandatory: for BC category verification)",
      "Income certificate issued through MeeSeva (mandatory: to establish family income eligibility)",
      "Date-of-birth proof or birth certificate (mandatory: for age eligibility verification)",
      "Aadhaar card (mandatory: for identity verification)",
      "Telangana ePASS ID or registration details (required for application identification)",
      "Residential or nativity certificate (mandatory: to establish Telangana residency)",
      "Valid passport copy (mandatory: for overseas study application)",
      "Academic marksheets and certificates from SSC, Intermediate and Graduation (mandatory: to establish educational qualifications and academic merit)",
      "Valid GRE or GMAT scorecard (required as per the current scheme guidelines)",
      "Valid TOEFL, IELTS or PTE scorecard (required as per the current scheme guidelines)",
      "Foreign university admission offer letter, Confirmation of Enrolment (COE) or I-20 document (mandatory: as applicable to the destination country and university)",
      "Valid student visa (mandatory: the current ePASS portal states that only students with COE/I-20 and visa can apply)",
      "Latest income-tax assessment or tax return documents (where applicable, for family income verification)",
      "Bank passbook copy of a nationalised bank (mandatory: for scholarship payment details)",
      "Recent passport-size photograph (mandatory: for application registration)",
      "Self-declaration regarding only one eligible child per family and one-time benefit (where required by the application)",
      "Any additional certificates or documents requested by the BC Welfare Department during certificate verification"
    ].join("; ");

    const result = await pool.query(
      `UPDATE schemes
       SET documents_required = $1
       WHERE id = $2 AND name = $3
       RETURNING id, name, documents_required`,
      [documents, 33, "Mahatma Jyotiba Phule BC Overseas Vidya Nidhi"]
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
