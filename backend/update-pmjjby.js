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
       WHERE id = 29
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Jeevan Jyoti Bima Yojana (PMJJBY) is a Central Government one-year renewable term life insurance scheme offered through participating banks and post offices in partnership with LIC and other authorised life insurance companies. Individual savings bank or eligible post-office account holders aged 18 to 50 years can enrol with their consent and authorisation for automatic premium deduction. Subscribers who enrol before attaining age 50 may continue annual renewal up to age 55, subject to scheme conditions. Only one eligible account may be used by an individual for coverage, even if the individual holds multiple accounts.",
        "The scheme provides life insurance cover of Rs. 2 lakh payable to the nominee or eligible claimant upon the insured subscriber's death due to any cause, subject to policy conditions. The current annual premium is Rs. 436 per subscriber and is automatically deducted from the designated bank or post-office account. The policy period generally runs from 1 June to 31 May and requires annual renewal. For eligible first-time enrolments during the policy year, pro-rata premiums may apply: Rs. 436 for June to August, Rs. 342 for September to November, Rs. 228 for December to February and Rs. 114 for March to May. Full annual premium applies at renewal. A 30-day lien period applies to first-time enrolments: death due to a cause other than an accident during this period is not covered. The premium and other terms remain subject to official government revision.",
        "Individual savings bank or eligible post-office account details, including account number and IFSC; completed PMJJBY Consent-cum-Declaration or enrolment form; accepted KYC identity proof and date-of-birth details; nominee name, address, date of birth and relationship details; guardian or appointee details if the nominee is a minor; active mobile number and contact details; and authorisation for annual automatic premium deduction. Aadhaar may be used for identity verification where accepted by the participating institution. For a future death claim, the nominee may need the prescribed claim form, death certificate, identity and bank details, nominee or legal-heir proof and other documents requested by the participating bank or insurer.",
        "Visit a participating bank branch, business correspondent or post office holding an eligible savings account and request PMJJBY enrolment. Some participating banks also provide enrolment through internet banking or mobile banking. Complete the prescribed consent-cum-declaration and auto-debit authorisation form, provide KYC and date-of-birth details, nominate a beneficiary and authorise deduction of the applicable premium. Retain the enrolment acknowledgement and confirm successful premium deduction. Coverage generally runs from 1 June to 31 May and is renewable annually, subject to eligibility, sufficient account balance and scheme conditions. Eligible first-time applicants joining during the policy year may pay the applicable pro-rata premium. For a death claim, the nominee or claimant should contact the participating bank or post office through which the subscriber was enrolled, obtain the prescribed claim form and submit it with the death certificate, claimant and nominee details and other documents required by the insurer. Claim settlement is subject to policy conditions, verification and the applicable lien period.",
        "Department of Financial Services, Ministry of Finance, Government of India; Life Insurance Corporation of India; participating banks and India Post",
        "https://financialservices.gov.in/pmjjby"
      ]
    );

    console.log("PMJJBY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
