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
       WHERE id = 36
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Ambedkar Overseas Vidya Nidhi is a Government of Telangana financial assistance scheme implemented by the Scheduled Castes Development Department for eligible Scheduled Caste students who wish to pursue postgraduate or higher studies at recognised universities and institutions abroad. Applicants must be residents of Telangana and belong to the Scheduled Caste community. The current Telangana ePASS overseas scholarship guidelines specify family income below Rs. 5 lakh per annum from all sources, at least 60 percent marks or equivalent grade in the qualifying degree, and prescribed GRE or GMAT and English-proficiency test scores under the applicable Government Orders. Only one child from a family is eligible. Admission, destination-country, passport, visa and other conditions must satisfy the applicable scheme guidelines and session notification.",
        "Selected eligible students may receive financial assistance of up to Rs. 20 lakh or the amount stated in the admission letter, whichever is lower, subject to the applicable Government Orders and sanction. Assistance supports approved overseas higher-education expenses such as tuition and living expenses. The scheme also provides a one-way economy-class air ticket and visa charges according to applicable rules. The Scheduled Castes Development Department's information manual specifies an airfare ceiling of Rs. 50,000 or actual cost, whichever is lower; applicants should confirm the currently applicable limit in the latest Government Order. Eligible countries listed by the Telangana ePASS portal are USA, Canada, Germany, France, UK, Singapore, Japan, South Korea, Australia and New Zealand. The scholarship is awarded through eligibility verification and merit-based selection, subject to available funds and Government approval. Registration does not guarantee selection or payment.",
        "Student's Aadhaar card or accepted identity details; Scheduled Caste community or caste certificate issued by MeeSeva or the competent authority; latest family income certificate from MeeSeva showing income below the prescribed annual limit; Telangana residence or nativity proof; SSC certificate and marks memo; Intermediate marks memo and study details; qualifying graduation degree certificate and complete long marks memos showing at least 60 percent marks or equivalent grade; valid GRE or GMAT scorecard as prescribed by the applicable Government Order; valid TOEFL, IELTS or PTE English-proficiency scorecard as prescribed; foreign university admission or offer letter; Confirmation of Enrolment (COE) or I-20 where applicable to the destination country; valid passport; appropriate student visa where required; bonafide certificate from the last educational institution attended; ration card or family details where required; recent passport-size photograph; applicant's bank passbook first page showing account holder name, account number and IFSC; completed Telangana ePASS overseas scholarship application and registration details; and any additional certificates or original documents requested by the District SC Development Officer or Commissionerate during verification. Applicants should confirm the latest session-specific checklist and test-score requirements before applying.",
        "Applicants should visit the official Telangana ePASS Overseas Scholarships portal at https://telanganaepass.cgg.gov.in/OverseasLinks.do and select Ambedkar Overseas Vidya Nidhi under SC Development. Applications must be submitted during the Government-announced registration window. Check the current session notification and applicable Government Orders before applying. Confirm SC community status, Telangana residence, annual family income below Rs. 5 lakh, qualifying degree marks, eligible foreign destination and prescribed entrance and English-proficiency test scores. Obtain the foreign university admission documentation, passport and appropriate visa as required by the current guidelines. Complete the online application with personal, family, academic, income, bank and overseas admission information and upload the prescribed certificates and scorecards. After registration, the applicant or parent should contact the concerned District SC Development Officer and attend district-level social-status and document verification with original certificates and the required attested copies. District authorities conduct field verification and forward eligible cases to the Commissionerate for pre-verification. The State Level Screening Committee considers eligible applications and selects candidates according to the prescribed guidelines and merit, subject to available intake and funds. Selected students receive assistance according to the sanction order and applicable instalment, immigration, utilisation and document requirements. Applicants should monitor the official ePASS portal for registration notices, certificate-verification schedules, selection lists and payment instructions. Registration alone does not guarantee a scholarship.",
        "Scheduled Castes Development Department, Government of Telangana; Telangana ePASS; Government Orders and guidelines for Ambedkar Overseas Vidya Nidhi",
        "https://telanganaepass.cgg.gov.in/OverseasLinks.do"
      ]
    );

    console.log("Ambedkar Overseas Vidya Nidhi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
