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
       WHERE id = 25
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Suraksha Bima Yojana (PMSBY) is a Government of India one-year renewable personal accident insurance scheme. It provides insurance protection against accidental death and specified permanent disabilities to eligible individual savings bank or participating post-office account holders aged 18 to 70 years. Enrolment requires the subscriber's consent and authorisation for automatic annual premium deduction. An individual holding multiple eligible accounts can obtain coverage through only one account.",
        "The annual premium is Rs. 20 per subscriber, subject to applicable government revisions. The scheme provides Rs. 2 lakh for accidental death, Rs. 2 lakh for specified permanent total disabilities, including irrecoverable loss of both eyes or loss of use of both hands or feet, and Rs. 1 lakh for specified permanent partial disabilities, including irrecoverable loss of sight of one eye or loss of use of one hand or foot. The insurance cover generally runs from 1 June to 31 May and is renewable annually through automatic premium deduction. Coverage is limited to specified accidental death and disability events under the policy. Ordinary hospitalisation and medical treatment expenses are not reimbursed under PMSBY.",
        "Individual savings bank account or eligible post-office savings account details; completed PMSBY Consent-cum-Declaration or enrolment form; valid KYC identity and personal details as required by the participating bank or post office; date-of-birth details to establish the age eligibility; nominee name, address and relationship details; guardian details if the nominee is a minor; and mobile number and contact information. Aadhaar may be used for KYC where required or available. For a future insurance claim, additional evidence such as death certificate, FIR or police records where applicable, post-mortem report where required, medical and disability certificates, discharge certificate and nominee or legal-heir documents may be requested according to the claim circumstances.",
        "Visit a participating bank branch or post office holding an eligible savings account and request PMSBY enrolment. Complete the prescribed Consent-cum-Declaration or enrolment form, provide the required KYC and date-of-birth details, nominate a beneficiary and authorise automatic deduction of the annual Rs. 20 premium. Some participating banks also provide enrolment through internet banking or mobile banking. Keep the enrolment acknowledgement and confirm that the premium has been successfully deducted. The cover is generally for 1 June to 31 May and renews annually subject to successful premium deduction, account status and scheme conditions. For an accident-related claim, the insured person or nominee should contact the participating bank or post office from which the premium was deducted, obtain the prescribed claim form and submit it with the required supporting evidence. Claim documents vary according to accidental death or disability. Enrolment and claim approval are subject to policy terms and conditions.",
        "Department of Financial Services, Ministry of Finance, Government of India; participating banks and India Post",
        "https://financialservices.gov.in/pradhan-mantri-suraksha-bima-yojana-pmsby"
      ]
    );

    console.log("PMSBY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
