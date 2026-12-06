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
       WHERE id = 12
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Kalyana Lakshmi Pathakam is a Telangana State Government marriage assistance scheme providing one-time financial support to eligible brides belonging to Scheduled Caste, Scheduled Tribe, Backward Class and Economically Backward Class communities, subject to residence, age, parental income and other applicable government conditions.",
        "Provides one-time marriage financial assistance of Rs. 1,00,116 to eligible beneficiaries, subject to approval and applicable scheme guidelines. The assistance is generally transferred to the bride's mother's bank account. Eligible parents of brides with disabilities may qualify for enhanced assistance of Rs. 1,25,145 under applicable provisions. The current portal and government orders should be checked for the amount and conditions applicable at the time of application.",
        "Bride's Aadhaar card; bride's caste or caste-cum-nativity certificate issued by the competent authority; latest income certificate issued through MeeSeva; bride's age proof such as Aadhaar, SSC certificate or another accepted document; bridegroom's Aadhaar or accepted identity and age proof; bride's mother's Aadhaar card; bride's mother's bank passbook showing account details; marriage certificate or accepted marriage confirmation document; bride's photograph; wedding photograph; VRO or Panchayat Secretary approval certificate where required; wedding card if available; bride's bank passbook where required, including applicable orphan cases; and any additional documents requested during official scrutiny.",
        "The bride must be a Telangana resident, must have completed 18 years of age at the time of marriage and must belong to the SC, ST, BC or EBC category covered by the scheme. The applicable combined parental annual income limits are Rs. 2,00,000 for SC and ST families, Rs. 2,00,000 for urban BC/EBC families and Rs. 1,50,000 for rural BC/EBC families. The bridegroom should generally be at least 21 years old. Apply through the Kalyana Lakshmi registration service on the Telangana ePASS portal or obtain assistance from an authorised MeeSeva centre. Enter the bride's, bridegroom's, family, income and marriage details. Upload scanned copies of the required original documents, including the bride's mother's bank account details. Submit the application for scrutiny by the concerned authorities. The application is subject to document verification and approval by the competent sanctioning authority. Financial assistance is released after sanction under applicable government procedures. Submission does not guarantee approval.",
        "Government of Telangana, Telangana ePASS",
        "https://telanganaepass.cgg.gov.in/KalyanaLakshmiLinks.jsp"
      ]
    );

    console.log("Kalyana Lakshmi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
