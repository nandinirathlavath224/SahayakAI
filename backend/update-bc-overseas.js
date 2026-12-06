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
       WHERE id = 33
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Mahatma Jyotiba Phule Overseas Vidya Nidhi is a Government of Telangana scholarship programme implemented by the Backward Classes Welfare Department for eligible students belonging to Backward Classes and Economically Backward Classes who wish to pursue postgraduate higher education abroad. The programme supports meritorious Telangana students from economically weaker families in accessing recognised foreign universities in specified countries. The current Telangana ePASS portal lists an annual family income ceiling below Rs. 5 lakh from all sources, at least 60 percent marks in graduation, admission documentation in the form of COE or I-20 and a valid student visa. Only one child from a family is eligible, and an individual can receive the award only once in a lifetime, subject to applicable Government Orders and session-specific guidelines. Age and other detailed eligibility conditions must be checked against the applicable Government Order and current notification.",
        "Selected eligible students may receive overseas education financial assistance of up to Rs. 20 lakh or the amount stated in the admission letter, whichever is lower, subject to scheme guidelines and sanction. The assistance supports approved tuition fees and related overseas study expenses. The scheme also provides one-way economy-class airfare and visa charges according to applicable Government Orders and approved limits. The current ePASS portal lists ten eligible countries: USA, UK, Australia, Canada, Singapore, Germany, New Zealand, Japan, France and South Korea. Selection merit is calculated using graduation performance with 60 percent weightage, GRE or GMAT with 20 percent weightage, and TOEFL, IELTS or PTE with 20 percent weightage. The portal states that applicants must possess scores from at least two of the listed entrance and English-proficiency tests for merit-list generation, even if the foreign university does not require those tests. Assistance is subject to selection, verification, available allocation and sanction; it is not an automatic entitlement.",
        "MeeSeva BC community or caste certificate; latest family income certificate from MeeSeva; Aadhaar card and identity details; Telangana residence or nativity proof where required; SSC and Intermediate marks memos; graduation certificate and complete long marks memo showing at least 60 percent marks or equivalent grade; valid GRE or GMAT scorecard; valid TOEFL, IELTS or PTE scorecard; foreign university admission offer letter; Confirmation of Enrolment (COE) or I-20 document as applicable to the destination country; valid passport; valid student visa; bank passbook and account details of the applicant; recent passport-size photograph; family income and employment details or supporting salary and tax documents where requested; self-declaration confirming that no other child in the family has received the benefit and that the applicant has not previously availed the award; and any additional certificates required by the Backward Classes Welfare Department during application or certificate verification. Applicants should check the current session's official document checklist because document and test-score requirements may be revised.",
        "Applicants should visit the official Telangana ePASS Overseas Scholarships portal at https://telanganaepass.cgg.gov.in/OverseasLinks.do and select Mahatma Jyothiba Phule Overseas Vidya Nidhi for BC and EBC students. Applications are accepted during Government-announced session windows. Confirm eligibility, including BC or EBC category, Telangana residence, family income below Rs. 5 lakh annually, graduation marks and eligible foreign destination. Obtain the required university admission letter, COE or I-20 and student visa before registration, as the current portal states that applicants without COE or I-20 and visa should not apply. Complete the online application with personal, family, academic, bank and overseas admission details and upload the prescribed certificates and entrance or English-proficiency test scores. The portal specifies merit weightage of 60 percent for graduation, 20 percent for GRE or GMAT and 20 percent for TOEFL, IELTS or PTE. It also requires scores from at least two of the listed tests for merit-list generation, even when the university does not require them. After online registration, the applicant must attend certificate verification according to the published schedule with the original documents and required attested copies. The District Backward Classes Welfare Office conducts social-status and document verification, and the State Level Screening Committee considers eligible applications and prepares selection or merit lists. Selected students receive assistance according to the sanction order, applicable instalment conditions and utilisation requirements. Registration does not guarantee selection or payment. Applicants should monitor the official ePASS portal for session notifications, verification schedules, merit lists and payment instructions.",
        "Backward Classes Welfare Department, Government of Telangana; Telangana ePASS; Government Orders G.O.Ms.No.23 dated 10-10-2016 and G.O.Ms.No.22 dated 22-11-2017",
        "https://telanganaepass.cgg.gov.in/OverseasLinks.do"
      ]
    );

    console.log("Mahatma Jyotiba Phule BC Overseas Vidya Nidhi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
