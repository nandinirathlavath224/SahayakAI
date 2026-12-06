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
       WHERE id = 35
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Rythu Bima is the Government of Telangana's Farmers Group Life Insurance Scheme, implemented through the Agriculture Department and Life Insurance Corporation of India (LIC). Its purpose is to provide financial security to the family members and dependants of an enrolled farmer in the event of the farmer's death due to any cause, including natural death. Eligible landholding farmers generally aged 18 to 59 years can be enrolled, subject to government records and scheme guidelines. Eligible Pattadar farmers and recognised Record of Forest Rights (RoFR) title holders are covered according to applicable enrolment rules. Farmer and nominee details are recorded through the Agriculture Department's online enrolment system. The entire insurance premium is paid by the Telangana Government.",
        "The registered nominee of an insured farmer is entitled to an insurance amount of Rs. 5,00,000 upon the insured farmer's death due to any cause, including natural death, subject to successful claim verification and policy conditions. The entire insurance premium is borne by the Government of Telangana, so the enrolled farmer does not pay the scheme premium. The official Rythu Bima portal states that the claim amount is transferred to the designated nominee's bank account through the online system and describes settlement within 10 days of the farmer's death. The policy year generally runs from 14 August to 13 August of the following year. Coverage depends on valid enrolment, eligibility and the applicable policy period.",
        "ENROLMENT: Farmer's Aadhaar card or Aadhaar details for identity verification; valid Pattadar Passbook or eligible Record of Forest Rights (RoFR) Patta details to establish eligible landholder status; farmer's date of birth and mobile number; completed Rythu Bima enrolment-cum-nomination form; nominee's Aadhaar or accepted identity details; nominee's name, age, relationship, address and contact information; and any additional land or identity records requested by the Agriculture Department. CLAIM: Official death certificate of the enrolled farmer; deceased farmer's Aadhaar and enrolment or LIC identification details; nominee's Aadhaar or accepted identity proof; nominee's bank passbook first page or bank account number and IFSC; completed Rythu Bima claim form; and guardian or appointee identity and bank details if the registered nominee is a minor. The Agriculture Department or LIC may request additional documents during claim verification. Applicants and nominees should confirm the current prescribed forms and checklist with the local Agriculture Extension Officer.",
        "Eligible farmers should contact their local Agriculture Extension Officer (AEO) or Mandal Agriculture Officer and provide the prescribed farmer identity, landholding and nominee details for Rythu Bima enrolment. The Agriculture Department collects the farmer's Aadhaar, Pattadar Passbook or eligible RoFR Patta details, date of birth, mobile number and nominee information. The authorised field officer uploads the enrolment details to the Government's Rythu Bima online portal, where farmer and land records are processed and verified for insurance coverage. The Government pays the insurance premium to LIC on behalf of eligible enrolled farmers. Farmers should check that their nominee and bank details are correctly recorded and retain any enrolment acknowledgement or LIC identification details provided. If an enrolled farmer dies, the nominee or family should inform the local Agriculture Extension Officer and provide the death certificate, nominee identity and bank details and prescribed claim documents. Agriculture Department officials initiate and forward the claim through the online system to LIC for verification and settlement. Once approved, the insurance amount is transferred to the designated nominee's bank account. The official portal provides Rythu Bima information and claim forms. Enrolment and claim settlement remain subject to eligibility, valid policy coverage and document verification.",
        "Department of Agriculture, Government of Telangana; Life Insurance Corporation of India; Telangana Rythu Bima official portal",
        "https://rythubharosa.telangana.gov.in/Default_Home.aspx"
      ]
    );

    console.log("Rythu Bima update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
