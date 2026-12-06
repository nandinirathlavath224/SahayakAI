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
       WHERE id = 17
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Telangana Pre-Matric Scholarships are educational financial assistance schemes administered through the Telangana ePASS portal for eligible school students belonging to specified welfare categories. Different components have separate eligibility conditions. The revised 2025 SC guidelines cover full-time SC students in Classes IX and X and children of parents or guardians engaged in specified unclean and hazardous occupations studying in Classes I to X.",
        "Under the revised guidelines in G.O.Ms.No.1 dated 08-01-2025, SC students in Classes IX and X receive Rs. 3,500 per year as day scholars or Rs. 7,000 as hostellers. Eligible children of persons engaged in specified unclean and hazardous occupations receive Rs. 3,500 per year as day scholars or Rs. 8,000 as hostellers in Classes III to X. A 10 percent additional allowance is provided for students with disabilities under these components. Payment is made through Direct Benefit Transfer (DBT), subject to eligibility, verification and sanction. Other pre-matric categories may have separate rates and conditions.",
        "Student Aadhaar card or accepted Aadhaar enrolment details; digitally signed caste certificate issued through MeeSeva for applicable caste-based components; income certificate issued by the competent authority through MeeSeva for components with an income ceiling; student or eligible parent/guardian bank account details linked with Aadhaar as required for DBT; latest passport-size photograph; school study or bonafide certificate; and occupation certificate issued by the competent authority for children of parents or guardians engaged in specified unclean and hazardous occupations. Additional documents may be required by the relevant scholarship component, school or welfare department.",
        "Visit the Telangana ePASS portal and open Pre-Matric Scholarship Services. Select the appropriate fresh or renewal registration option for the student's category and academic year. Enter student, parent or guardian and school details, provide Aadhaar and bank information, and complete the required eligibility checks. SC students applying under the Classes IX and X component must satisfy the SC category, full-time study and parental income conditions. Under the unclean and hazardous occupation component, eligible students in Classes I to X must provide the required occupation certificate; there is no family income ceiling for this component. Submit the application and follow the portal instructions for downloading or providing supporting documents to the school Headmaster. The Headmaster and concerned welfare authorities verify the application and forward eligible cases for sanction. Approved scholarship amounts are transferred through DBT. Eligibility, registration dates and document requirements vary by component and academic year. Submission does not guarantee approval.",
        "Government of Telangana, Telangana ePASS and Scheduled Caste Development Department",
        "https://telanganaepass.cgg.gov.in/PrematricLinks.do"
      ]
    );

    console.log("Telangana Pre-Matric Scholarships update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
