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
       WHERE id = 6
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Government credit scheme providing institutional collateral-free loans to eligible Indian citizens and non-corporate micro enterprises for income-generating activities in manufacturing, trading, services and eligible agriculture-allied sectors.",
        "Loans are offered under four categories: Shishu up to Rs. 50,000; Kishor above Rs. 50,000 and up to Rs. 5 lakh; Tarun above Rs. 5 lakh and up to Rs. 10 lakh; and Tarun Plus above Rs. 10 lakh and up to Rs. 20 lakh. Tarun Plus is available only to entrepreneurs who have successfully repaid a previous Tarun-category loan. Loans can support term finance and working capital requirements. Approval and applicable interest rates are determined by the lending institution.",
        "Aadhaar and PAN or other identity documents as required by lender KYC; address proof; recent passport-size photograph; bank account details; completed loan application form; business address and activity proof or registration documents, where applicable; business plan or project report; Udyam registration certificate, where applicable; machinery or equipment quotations, where applicable; financial statements or income-tax returns, if requested by the lender. Exact documents vary by lender and loan proposal.",
        "Prepare a business plan and identify the required loan amount and purpose. Apply through a participating bank, Regional Rural Bank, Small Finance Bank, NBFC or Micro Finance Institution, or explore the JanSamarth portal. Submit the application and lender-requested KYC and business documents. The lending institution assesses the applicant, business proposal and repayment capacity before deciding on sanction and disbursement. Loan approval is not automatic.",
        "Department of Financial Services, Ministry of Finance, Government of India",
        "https://www.financialservices.gov.in/pradhan-mantri-mudra-yojana-pmmy"
      ]
    );

    console.log("MUDRA update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
