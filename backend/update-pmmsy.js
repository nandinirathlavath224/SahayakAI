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
       WHERE id = 24
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Matsya Sampada Yojana (PMMSY) is a Government of India programme implemented by the Department of Fisheries, Ministry of Fisheries, Animal Husbandry and Dairying. It aims to develop sustainable fisheries and aquaculture, increase fish production and productivity, improve infrastructure, strengthen post-harvest management and support the livelihoods of fishers and fish farmers. Eligible beneficiaries include individual fishers, fish farmers, fish workers, fish vendors, entrepreneurs, Self-Help Groups, Joint Liability Groups, fisheries cooperatives, federations and eligible organisations. In Telangana, the Fisheries Department implements approved activities through district-level processes and the tMatsya online fisheries information management system.",
        "Eligible beneficiary-oriented activities may receive government assistance up to 40 percent of the prescribed unit cost for general-category beneficiaries and up to 60 percent for SC/ST and women beneficiaries, subject to the specific activity, approved unit cost and current scheme guidelines. Supported activities include fish farming, freshwater aquaculture, hatcheries, fish seed production, pond construction, fish and prawn production, recirculatory aquaculture systems, fish processing, value-added products, marketing facilities, insulated vehicles and other approved fisheries infrastructure. The beneficiary must arrange the remaining project contribution through own funds or eligible bank finance where required. Assistance is subject to project appraisal, approval, implementation conditions and availability of funds; the percentages are not a guaranteed subsidy on every project.",
        "Aadhaar card or other government-accepted identity proof; applicant photograph; bank passbook or bank account details; Detailed Project Report (DPR) or Self-Contained Proposal (SCP) describing the proposed fisheries activity, technical details, project cost and implementation schedule; land ownership records or registered lease agreement where land or a water body is required; bank consent for financing the non-subsidy portion or declaration of own investment; caste certificate for SC/ST applicants where applicable; group, SHG, cooperative, federation or organisation registration documents for institutional applicants; and required licences, statutory clearances, water-source details and other technical permissions depending on the proposed activity. The District Fisheries Office may prescribe additional documents according to the activity and current guidelines.",
        "In Telangana, applicants should contact their District Fisheries Officer or use the official tMatsya Fisheries Information Management System. Register through the appropriate applicant registration option and select the relevant fisheries or freshwater aquaculture activity. Prepare a Detailed Project Report or Self-Contained Proposal where required, including project design, estimated costs, land or water-body details, funding arrangements and implementation schedule. Submit the proposal and supporting documents through the prescribed district or online process. The District Fisheries Department examines applicant eligibility, project feasibility, technical requirements and applicable category conditions. Proposals are considered and forwarded for approval according to the State and Central Government procedures and available funds. After sanction, the beneficiary must follow the approved implementation, inspection and subsidy-release conditions. The Government of India PMMSY FAQ directs beneficiaries to submit DPRs or SCPs to the respective District Fisheries Office. Applicants should confirm the current application window, activity availability and document checklist with the District Fisheries Officer. Submission does not guarantee approval or financial assistance.",
        "Department of Fisheries, Ministry of Fisheries, Animal Husbandry and Dairying, Government of India; Department of Fisheries, Government of Telangana",
        "https://tmatsya.telangana.gov.in/"
      ]
    );

    console.log("PMMSY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
