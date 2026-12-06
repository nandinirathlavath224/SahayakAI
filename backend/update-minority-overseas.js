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
       WHERE id = 38
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "The Chief Minister's Overseas Scholarship Scheme for Minorities is a Government of Telangana financial assistance programme implemented by the Minorities Welfare Department for eligible students from notified minority communities who wish to pursue postgraduate or doctoral studies at recognised foreign universities. Applicants must be residents of Telangana and satisfy the prescribed minority-community and family-income conditions. The current Telangana ePASS portal specifies annual family income below Rs. 5 lakh from all sources and at least 60 percent marks in graduation for postgraduate studies, with the applicable qualifying academic requirement for doctoral studies as prescribed by Government Orders. Applicants must secure admission to an eligible foreign university and meet the prescribed GRE or GMAT and English-proficiency test requirements. Only one child from a family is eligible, and an individual can receive the award only once in a lifetime. Detailed conditions, including any age criteria, must be checked against the applicable Government Orders and current session notification.",
        "Selected eligible minority students may receive overseas higher-education financial assistance of up to Rs. 20 lakh or the amount stated in the admission letter, whichever is lower, subject to applicable Government Orders and sanction. The assistance supports approved overseas education expenses such as tuition and living costs. The scheme also provides a one-way economy-class air ticket according to applicable rules and the current session notification. The current Telangana ePASS portal lists USA, UK, Australia, Canada, Singapore, Germany, New Zealand, Japan, France and South Korea as eligible countries. Assistance is provided only to candidates selected after eligibility and document verification and is subject to available funds and Government approval. Registration does not guarantee selection or payment.",
        "Minority community certificate issued by MeeSeva or the competent authority; latest family income certificate from MeeSeva showing income below the prescribed annual limit; date-of-birth certificate or accepted age proof; Aadhaar card or accepted identity details; Telangana residential or nativity certificate; Telangana ePASS registration ID and completed online application; SSC and Intermediate certificates and marks memos; graduation degree certificate and marks memos for postgraduate applicants; postgraduate degree certificate and marks memos for doctoral applicants; valid GRE or GMAT scorecard as prescribed by the applicable Government Order; valid TOEFL, IELTS or other accepted English-proficiency scorecard; foreign university admission offer letter; I-20, Confirmation of Enrolment or equivalent admission document as applicable to the destination country; valid passport; appropriate student visa where required; latest income-tax assessment or tax-return documents where requested; nationalised bank passbook first page showing account holder name, account number and IFSC; recent passport-size photograph; family self-certification confirming that no other child has received the award and that the applicant has not previously availed it; and any additional original certificates or documents requested by the District Minorities Welfare Office during verification. Applicants should follow the current session's official checklist because document and test-score requirements may change.",
        "Applicants should visit the official Telangana ePASS Overseas Scholarships portal at https://telanganaepass.cgg.gov.in/OverseasLinks.do and select Chief Minister's Overseas Scholarship Scheme for Minorities. Applications must be submitted within the registration window announced by the Government for the relevant session. Applicants should check the current notification and applicable Government Orders before registering. Confirm minority-community status, Telangana residence, annual family income below Rs. 5 lakh, qualifying academic marks, eligible foreign destination and prescribed entrance and English-proficiency test scores. Obtain the foreign university admission letter and other required overseas admission documents, passport and visa as prescribed. Complete the online application with personal, family, academic, income, bank and overseas admission information and upload the required certificates and scorecards. Submit the application and retain the acknowledgement and registration details. The applicant and parent or guardian should attend certificate verification at the concerned District Minorities Welfare Office according to the published schedule, carrying original documents and required copies. District officials scrutinise community, income, academic and admission records and forward eligible applications for consideration by the competent selection authorities. Candidates are selected according to the applicable guidelines, merit and available allocation. Selected students receive assistance according to the sanction order and applicable utilisation and instalment conditions. Applicants should monitor the official ePASS portal for registration deadlines, verification schedules, selection lists and payment instructions. Registration alone does not guarantee a scholarship. The portal currently lists the Fall 2026 registration deadline as 31 December 2026 at 5:00 PM; applicants should check the portal for any subsequent change.",
        "Minorities Welfare Department, Government of Telangana; Telangana ePASS; G.O.Ms.No.24 dated 19-05-2015 and subsequent Government Orders and session notifications",
        "https://telanganaepass.cgg.gov.in/OverseasLinks.do"
      ]
    );

    console.log("Chief Minister's Overseas Scholarship Scheme for Minorities update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
