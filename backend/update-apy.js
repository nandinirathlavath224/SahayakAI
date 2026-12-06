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
       WHERE id = 5
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "A voluntary contributory pension scheme administered by the Pension Fund Regulatory and Development Authority (PFRDA), primarily intended to provide old-age income security.",
        "Guaranteed monthly pension of Rs. 1,000, Rs. 2,000, Rs. 3,000, Rs. 4,000 or Rs. 5,000 after the subscriber reaches age 60, depending on contributions and the selected pension slab. The spouse is entitled to receive the same pension after the subscriber's death. After both subscriber and spouse pass away, the nominee receives the accumulated pension wealth.",
        "Savings bank account or post-office savings bank account; completed APY registration form; nominee details (mandatory); spouse details, where applicable; Aadhaar details for identification (desirable but not mandatory at enrolment); mobile number (optional for scheme updates); KYC documents required by the enrolling bank or post office.",
        "Visit the bank branch or post office where the applicant holds a savings account. Complete the APY registration form, provide nominee and applicable spouse details, select a pension amount and contribution frequency, and authorise automatic deductions from the savings account. Contributions may be monthly, quarterly or half-yearly. Applicants must satisfy the current eligibility conditions, including the income-tax payer restriction.",
        "Pension Fund Regulatory and Development Authority (PFRDA)",
        "https://pfrda.org.in/web/pfrda/schemes/atal-pension-yojana-apy"
      ]
    );

    console.log("APY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
