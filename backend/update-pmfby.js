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
       WHERE id = 7
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Government crop insurance scheme providing financial protection to eligible farmers against specified crop losses arising from non-preventable natural risks, subject to notified crops, areas, seasons and operational guidelines.",
        "Provides insurance coverage for eligible standing crop yield losses caused by specified natural risks, prevented sowing due to adverse weather, specified post-harvest losses and notified localised calamities. Maximum farmer premium contribution is 2% of the sum insured for Kharif food and oilseed crops, 1.5% for Rabi food and oilseed crops, and 5% for annual commercial and horticultural crops. The remaining eligible premium is subsidised by the government. Claims are subject to notified conditions, assessment and scheme guidelines.",
        "Aadhaar or other accepted identity details; bank passbook or bank account details; land ownership records such as Record of Rights or Land Possession Certificate; tenancy, lease or sharecropping agreement and supporting documents, where applicable; details of notified crop, cultivated area and sowing; completed crop insurance application; mobile number and other information required for registration. Exact document requirements depend on farmer category, State notification and enrolment method.",
        "Check the current season notification to confirm eligible crops, areas, insurer and enrolment deadline. Apply through the official PMFBY portal, a Common Service Centre, participating bank or authorised insurance intermediary. Provide farmer identity, bank, land and crop details along with the required supporting documents. Pay the applicable farmer premium, if any, within the notified deadline and retain the application receipt. Use the official portal to track application status and report eligible crop losses within the prescribed time limits.",
        "Ministry of Agriculture and Farmers Welfare, Government of India",
        "https://pmfby.gov.in/"
      ]
    );

    console.log("PMFBY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
