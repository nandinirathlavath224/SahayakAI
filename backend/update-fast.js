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
       WHERE id = 32
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Financial Assistance to Students of Telangana (FAST) refers to Telangana's post-matric scholarship and reimbursement of tuition fee programme, covering Reimbursement of Tuition Fee (RTF) and Maintenance Fee (MTF) for eligible students belonging to Scheduled Castes, Scheduled Tribes, Backward Classes, Economically Backward Classes, Minority communities and Persons with Disabilities. The programme supports eligible students pursuing post-matric and post-secondary education in recognised institutions. From Academic Year 2026-27, Telangana G.O.Ms.No.9 dated 06-06-2026 provides consolidated implementation guidelines and extends Direct Benefit Transfer to eligible categories. Students must satisfy domicile, community, income, course, institution, admission and other prescribed conditions. The consolidated 2026-27 guidelines state a family income ceiling of Rs. 2.5 lakh annually; however, the existing ePASS eligibility information continues to display older category-specific income limits. Applicants should confirm the applicable income rule with the live ePASS application and concerned Welfare Department before applying.",
        "The programme provides Reimbursement of Tuition Fee (RTF) for eligible compulsory non-refundable tuition and other approved fees fixed by the Telangana Admission and Fee Regulatory Committee (TAFRC) or competent authority. Refundable caution money and security deposits are excluded. Maintenance Fee (MTF) or academic allowance is provided according to course group and student accommodation status. Under the 2026-27 consolidated guidelines, monthly State rates are: Professional courses Rs. 1,500 for college-attached hostel students and Rs. 650 for day scholars; PG courses Rs. 1,500 and Rs. 650 respectively; Degree academic courses Rs. 1,000 and Rs. 500 respectively; Intermediate or 10+2 courses Rs. 750 and Rs. 500 respectively. Eligible students with disabilities receive an additional 10 percent allowance. From Academic Year 2026-27, the RTF and MTF scholarship amount is transferred through Direct Benefit Transfer using the Aadhaar Payment Bridge System to the eligible student's Aadhaar-seeded bank account. The student must pay the applicable tuition fee to the institution within seven working days after receiving the reimbursement. Actual RTF depends on approved course and institution fees and is not a fixed universal amount.",
        "Student Aadhaar number and identity details; SSC hall ticket number, year of passing and examination type; caste or community certificate obtained through MeeSeva for applicable categories; income certificate obtained through MeeSeva for the relevant financial year; Telangana domicile or residence details as required; active bank account in the student's own name, Aadhaar-seeded and linked to an active mobile number under the 2026-27 guidelines; bank passbook first page showing student name, account number and IFSC where required by the portal; recent passport-size photograph; study or bonafide certificates for the last seven consecutive years where applicable; college admission, course and institution details; CET rank card and allotment order for applicable entrance-test admissions; previous academic marks memos and promotion details for renewal or academic verification; disability certificate for students applying under the PwD category; and any additional information requested by ePASS or the concerned Welfare Department. The 2026-27 ePASS fresh registration page currently states that a bank passbook upload is not required for EBC applicants, although the consolidated guidelines prescribe an Aadhaar-seeded account in the student's own name. Follow the current portal instructions and departmental clarification.",
        "Students should visit the official Telangana ePASS portal at https://telanganaepass.cgg.gov.in/ and select the applicable Post-Matric Scholarship fresh or renewal registration for the academic year. Complete the required pre-registration using SSC hall ticket and Aadhaar details, provide community, income, study, course, institution and bank information, and complete biometric authentication at a MeeSeva centre where required. Upload or provide the documents and details requested by the current portal. The educational institution verifies admission, course, attendance and student eligibility and forwards the application to the concerned District Welfare Officer. Caste, income and domicile information may be verified electronically through MeeSeva integration, and bank details are checked through NPCI. The District Welfare Officer scrutinises and sanctions eligible RTF and MTF claims. Under the 2026-27 guidelines, both components are transferred to the eligible student's Aadhaar-seeded bank account through DBT/APBS. Students must remit the tuition fee to the institution within seven working days of receiving the reimbursement. The portal remains open throughout the year under the consolidated guidelines, with academic-year disbursal windows prescribed by the Government. Students admitted from 2026-27 onwards are eligible for the proposed auto-renewal process when the institution confirms promotion and continuation in the same course. A minimum of 75 percent attendance, satisfactory academic performance and continued eligibility are required. The new G.O.Ms.No.9 specifies a consolidated Rs. 2.5 lakh income ceiling, while the existing ePASS eligibility page still displays older category-specific income limits; students should confirm the applicable rule with the concerned Welfare Department before submission. Application does not guarantee sanction, and benefits are subject to verification and approval.",
        "Government of Telangana, Scheduled Castes Development Department; Social Welfare Department; Telangana ePASS; concerned SC, ST, BC, EBC, Minority and Disabled Welfare Departments",
        "https://telanganaepass.cgg.gov.in/"
      ]
    );

    console.log("FAST scholarship update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
