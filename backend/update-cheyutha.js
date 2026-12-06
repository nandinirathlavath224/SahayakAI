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
       WHERE id = 21
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "The Telangana Cheyutha Health Scheme provides health coverage through the Rajiv Aarogyasri programme for eligible economically weaker and BPL families. The Telangana Government describes coverage of up to Rs. 10 lakh per eligible family for approved medical treatment at empanelled hospitals. This health insurance and cashless treatment initiative is separate from the Cheyutha social security pension programme, which is associated with the former Aasara pension scheme.",
        "Eligible families receive health coverage of up to Rs. 10,00,000 for approved medical procedures under the Rajiv Aarogyasri initiative. The programme provides access to 1,672 medical packages across 21 specialties, subject to beneficiary eligibility, approved package conditions, medical necessity and treatment at empanelled hospitals. Eligible treatment is provided cashlessly under the applicable scheme rules. Coverage is not a cash payment to the beneficiary.",
        "Telangana White Food Security Card or accepted ration card for household and beneficiary eligibility verification; Aadhaar card or other identity proof accepted by the health scheme; Rajiv Aarogyasri health card, if already issued; patient medical records, diagnostic reports and prescriptions; hospital referral, admission or treatment documents where applicable; and any additional documents requested by the Aarogyamitra desk or Rajiv Aarogyasri Trust for beneficiary verification and treatment authorisation. Requirements may vary depending on the treatment and hospital.",
        "Visit a Rajiv Aarogyasri empanelled hospital and approach its Aarogyamitra help desk. Provide the patient's ration card or Food Security Card and accepted identity details for beneficiary verification. If an Aarogyasri health card is available, present it along with relevant medical records and prescriptions. The hospital's Aarogyamitra staff assist with beneficiary verification, selection of an eligible treatment package and submission of the required pre-authorisation request to the scheme authorities. After approval, eligible treatment is provided cashlessly according to the approved package and scheme rules. Patients should confirm hospital empanelment, package availability and authorisation requirements before treatment. Coverage is subject to eligibility and approval; visiting a hospital or submitting documents alone does not guarantee cashless approval. This healthcare scheme must not be confused with Cheyutha pensions, which concern monthly social security assistance.",
        "Government of Telangana, Health Medical and Family Welfare Department, Rajiv Aarogyasri Health Care Trust",
        "https://rajivaarogyasri.telangana.gov.in/"
      ]
    );

    console.log("Cheyutha Health Scheme update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
