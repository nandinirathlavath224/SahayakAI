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
       WHERE id = 40
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Rajiv Yuva Vikasam is a Government of Telangana self-employment assistance programme introduced in 2025 to support eligible unemployed youth from Scheduled Castes, Scheduled Tribes, Backward Classes, minority communities and Economically Backward Classes/EWS communities. The programme is implemented through the respective welfare and finance corporations. Its purpose is to help eligible applicants establish income-generating self-employment activities in sectors such as transport, agriculture and allied activities, small businesses and other eligible enterprises. Published guidelines prescribe family-income limits generally of Rs. 1.5 lakh per annum for rural applicants and Rs. 2 lakh for urban applicants. The published SC action-plan age limits are generally 21-50 years for non-agricultural activities and 21-60 years for agriculture and allied activities. Applicants must satisfy the applicable corporation's community, residence, age, income, household and activity-specific conditions. The exact eligibility requirements may differ under subsequent community-specific action plans.",
        "Under the original 2025 Rajiv Yuva Vikasam scheme, eligible self-employment projects were announced with financial assistance of up to Rs. 4 lakh per applicant. The published subsidy pattern for the original unit-cost categories is 100 percent subsidy for units costing up to Rs. 50,000; 90 percent subsidy for units costing Rs. 50,001 to Rs. 1 lakh; 80 percent subsidy for units costing above Rs. 1 lakh up to Rs. 2 lakh; and 70 percent subsidy for units costing above Rs. 2 lakh up to Rs. 4 lakh. The remaining eligible project cost in bank-linked categories is financed through a bank loan, subject to sanction and applicable conditions. Certain later community-specific action plans contain additional categories and provisions, including separate agricultural, allied-sector and training activities. Assistance is intended for approved income-generating assets and self-employment activities, not an unrestricted cash grant. The actual subsidy, bank contribution, project ceiling and eligible activity must be confirmed against the current action plan of the applicant's welfare corporation. Selection and financial assistance are not guaranteed by registration.",
        "Aadhaar card; caste or community certificate issued by MeeSeva or the competent authority; Ration Card or Food Security Card; latest income certificate issued through MeeSeva where required; recent passport-size photograph; applicant's mobile number and Telangana residential address; completed online application and acknowledgement number; bank account details including account holder name, account number, bank, branch and IFSC; educational qualification certificates where relevant to the proposed activity; permanent driving licence for eligible transport-sector activities; Pattadar Passbook or accepted land records for eligible agriculture activities; SADAREM disability certificate where disability-related eligibility or preference is claimed; skill-training, technical qualification or experience certificate where relevant; vulnerable-group or other prescribed certificate where applicable; project details, quotations or business estimates if requested by the concerned corporation or bank; and any additional documents prescribed by the relevant SC, ST, BC, Minority or EBC/EWS welfare corporation. The applicant should follow the current corporation notification because requirements vary by activity and action plan.",
        "Applicants should first check the latest Rajiv Yuva Vikasam notification and application availability through the Telangana OBMMS portal at https://tgobmmsnew.cgg.gov.in/ and the website or office of the relevant welfare corporation. When a fresh application window is announced, eligible applicants should register and select the applicable corporation and self-employment activity. Enter the applicant's personal, residential, community, family-income, bank and proposed-project details accurately and upload the prescribed certificates. Submit the online application and save the acknowledgement. Applicants should submit a printed application and supporting documents to the concerned Mandal Praja Palana Seva Kendra, MPDO office or Municipal office if required by the notification. The competent Mandal, Municipal and welfare-corporation authorities verify community, residence, age, income, household eligibility and project details. The proposed enterprise may be assessed for feasibility and suitability. Applications are considered according to the applicable corporation action plan, available targets, selection priorities and funds. For approved bank-linked projects, the bank evaluates its share of financing and the corporation processes the eligible subsidy according to sanction conditions. Applicants should retain their application number and follow official instructions for verification, selection, sanction and implementation. The original 2025 application window was 15 March to 14 April 2025; a fresh 2026-27 application window has not been confirmed in the reviewed sources. Applicants must not assume registration is currently open or that submission guarantees selection or payment.",
        "Government of Telangana; Scheduled Caste Development Department; Telangana SC Cooperative Development Corporation; Telangana Minorities Welfare Department; Telangana OBMMS; relevant district administrations and welfare corporations",
        "https://mahabubabad.telangana.gov.in/sc-corporation/"
      ]
    );

    console.log("Rajiv Yuva Vikasam Scheme update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
