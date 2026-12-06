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
       WHERE id = 16
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Maha Lakshmi is a Telangana State Government women empowerment initiative announced as part of the six guarantees. Its three components are free travel for eligible women, girls and transgender persons on specified TSRTC buses within Telangana; subsidised domestic LPG refills at an effective cost of Rs. 500 for eligible households; and a proposed monthly financial assistance of Rs. 2,500 to women who are heads of their families. The free bus travel and LPG subsidy components have been implemented for eligible beneficiaries. The Rs. 2,500 monthly assistance remains an announced component, and a current operational application and payment process has not been confirmed.",
        "1. Free bus travel: eligible women, girls and transgender persons can travel without fare on specified TSRTC services within Telangana, subject to identity and service conditions. 2. LPG subsidy: eligible White Food Security Card households with an active domestic LPG connection in the applicant's name can receive the benefit of a subsidised cylinder at an effective cost of Rs. 500, subject to approved refill limits and subsidy procedures. 3. Monthly financial assistance: Rs. 2,500 was announced for women who are heads of their families, but current operational payment and application arrangements have not been confirmed. Do not treat this announced benefit as an active payment.",
        "For free bus travel: Aadhaar card or another identity document accepted by TSRTC to establish identity and applicable Telangana eligibility. For LPG subsidy: Telangana White Food Security Card or ration card; Aadhaar details; active domestic LPG connection and consumer number in the applicant's name; Praja Palana application or beneficiary registration details; bank account details for subsidy transfer; and any additional information requested by the Civil Supplies Department or LPG distributor. For the announced Rs. 2,500 monthly assistance: documents and eligibility requirements should be confirmed only after the government publishes operational guidelines.",
        "Free bus travel: eligible women, girls and transgender persons can show Aadhaar or accepted identity proof to the conductor and obtain a zero-fare ticket on eligible TSRTC Palle Velugu and Express services for travel within Telangana. Check service exclusions and current TSRTC instructions. LPG subsidy: eligible applicants must have a Telangana White Food Security Card, an active domestic LPG connection in the applicant's name and the required Praja Palana beneficiary application. The subsidy is processed through the prescribed government and oil marketing company mechanism, generally through DBT. Eligible refill quantities are restricted by the household's average LPG consumption over the preceding three years under the applicable guidelines. Contact the Civil Supplies Department, local ration office or LPG distributor for beneficiary verification and corrections. Monthly assistance: although Rs. 2,500 for women who head their families was announced as part of the guarantee, a current operational registration, eligibility and payment process has not been confirmed. Applicants should wait for official government instructions rather than rely on unofficial registration links. Benefits are subject to current government orders and eligibility verification.",
        "Government of Telangana",
        "https://www.telangana.gov.in/government-initiatives/"
      ]
    );

    console.log("Maha Lakshmi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
