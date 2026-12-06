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
       WHERE id = 8
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Government health assurance scheme providing eligible poor and vulnerable families with cashless secondary and tertiary hospitalisation coverage. The scheme also extends coverage to all Indian senior citizens aged 70 years and above, irrespective of income, under the senior-citizen provisions.",
        "Provides health coverage up to Rs. 5 lakh per eligible family per year on a family-floater basis for covered hospitalisation at empanelled hospitals. Benefits include eligible secondary and tertiary care, applicable day-care procedures, treatment of pre-existing conditions from day one, up to 3 days of pre-hospitalisation and up to 15 days of post-hospitalisation expenses. Eligible beneficiaries can receive cashless treatment at empanelled hospitals across India. All Indian citizens aged 70 years and above are eligible irrespective of income under the senior-citizen provisions, with a separate coverage arrangement for senior citizens.",
        "Aadhaar card for identity verification and e-KYC; ration card or recognised family identification document, where required; other accepted government-issued photo identity proof; existing Ayushman Bharat PM-JAY card, if already issued; mobile number for OTP and communication, where applicable. Additional family or eligibility documents may be required during beneficiary identification. Requirements depend on the applicable eligibility category and enrolment process.",
        "Check beneficiary eligibility through the official National Health Authority beneficiary portal or visit a Common Service Centre or empanelled hospital for assistance. Complete beneficiary identification and the required verification or Aadhaar e-KYC process. Follow the card-generation process for eligible family members. Senior citizens aged 70 years and above can enrol under the senior-citizen provisions irrespective of income. After enrolment, visit an empanelled hospital and present the Ayushman card or accepted beneficiary identification to access eligible cashless treatment. For assistance, call the PM-JAY helpline at 14555.",
        "National Health Authority, Ministry of Health and Family Welfare, Government of India",
        "https://pmjay.gov.in/"
      ]
    );

    console.log("PM-JAY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
