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
       WHERE id = 13
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Shaadi Mubarak is a Telangana State Government marriage assistance scheme for eligible brides belonging to minority communities. It provides one-time financial support for marriage expenses, subject to Telangana residency, minimum age, parental income and other applicable government conditions.",
        "Provides one-time marriage financial assistance of Rs. 1,00,116 to eligible beneficiaries, subject to government approval. Under Telangana Government Order G.O.Ms.No.4 dated 29 June 2019, assistance of Rs. 1,25,145 is provided for parents of a bride with a disability, irrespective of caste, subject to applicable provisions and verification.",
        "Bride's Aadhaar card; bride's mother's Aadhaar card; bridegroom's Aadhaar card or accepted identity proof; latest income certificate issued through MeeSeva; required caste-cum-nativity or other accepted community and residence certificate; bride's age proof; bride's photograph; wedding photograph; marriage certificate; confirmation letter from the concerned religious head; bride's mother's bank passbook with account details; bride's bank passbook for orphan applicants where applicable; disability certificate and SADAREM details if claiming disability-related enhanced assistance; and any additional documents requested by the competent authority.",
        "The applicant must satisfy the Telangana residency and minority-community requirements. The combined annual parental income must not exceed Rs. 2,00,000. The bride should be at least 18 years old and the bridegroom should be at least 21 years old, subject to the applicable scheme rules. Visit the Telangana ePASS portal and select Shaadi Mubarak registration. Enter the bride's, bridegroom's, family, income and marriage particulars. Provide the required MeeSeva income-certificate and integrated-certificate details, bank account details and scanned documents. The bride's mother's bank account details are required for verification; separate bride's bank details are required for orphan applicants where applicable. Submit the application for scrutiny by the concerned authorities. Assistance is released only after verification and sanction. Application submission does not guarantee approval.",
        "Government of Telangana, Telangana ePASS",
        "https://telanganaepass.cgg.gov.in/ShaadiMubharak.do"
      ]
    );

    console.log("Shaadi Mubarak update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
