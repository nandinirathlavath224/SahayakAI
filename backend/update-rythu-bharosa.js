require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET
         description = $1,
         benefits = $2,
         documents_required = $3,
         application_process = $4,
         source_name = $5,
         source_url = $6
       WHERE id = 14
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Rythu Bharosa is a Telangana State Government agricultural investment support scheme implemented by the Agriculture Department. It provides financial assistance to eligible farmers based on cultivable agricultural land registered in their names in the Bhu Bharati land records. Recognised Forest Rights (RoFR) patta holders are also covered, subject to applicable government guidelines. Non-arable land is excluded.",
        "Provides agricultural investment support of Rs. 12,000 per acre per year to eligible landholders. The assistance is generally released in two seasonal instalments of Rs. 6,000 per acre for Kharif and Rs. 6,000 per acre for Rabi through Direct Benefit Transfer (DBT) to the registered bank account. The amount is subject to eligible cultivable land extent, verification and applicable government orders.",
        "Aadhaar card or Aadhaar number for identity verification; Pattadar Passbook (PPB); Bhu Bharati land ownership or registration records; bank passbook or accepted bank account proof; bank account number and IFSC code; registered mobile number; agricultural land survey number and extent; Recognition of Forest Rights (RoFR) patta documents for applicable beneficiaries; Aadhaar consent form where required; completed Rythu Bharosa Bank Details Collection Form where requested by the Agriculture Department; and any additional records required for land, identity or bank verification.",
        "Check that the applicant's eligible agricultural land is correctly recorded in the Bhu Bharati land records. Verify the Pattadar Passbook, survey number, land extent and registered bank account details. Provide Aadhaar and bank information, consent and other required records to the Agriculture Department when requested. The department verifies eligible landholdings and beneficiary details using official records and its scheme portal. Eligible assistance is transferred directly to the verified bank account through DBT in seasonal instalments after approval. For missing land records, incorrect bank details or beneficiary-list issues, contact the local Agriculture Officer or Mandal Agriculture Office and follow the current government instructions. Do not assume that every landholder or tenant farmer qualifies; only eligible cultivable land and beneficiary categories covered by current guidelines are considered. Submission of details does not guarantee payment.",
        "Department of Agriculture, Government of Telangana",
        "https://www.rythubharosa.telangana.gov.in/"
      ]
    );

    console.log("Rythu Bharosa update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
