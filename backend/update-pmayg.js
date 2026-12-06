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
       WHERE id = 11
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Awaas Yojana-Gramin (PMAY-G) is a rural housing scheme of the Government of India that provides financial assistance to eligible rural households without a pucca house or living in kutcha and dilapidated houses, subject to prescribed beneficiary identification, selection and verification criteria.",
        "Eligible beneficiaries in plain areas receive unit assistance of Rs. 1.20 lakh for construction of a pucca house. The prescribed minimum house size is 25 square metres, including a dedicated area for hygienic cooking. Assistance of Rs. 12,000 for toilet construction is provided through convergence with Swachh Bharat Mission-Gramin, MGNREGS or another permitted funding source. Beneficiaries are also facilitated with 90/95 person-days of unskilled wage employment through convergence with MGNREGS, according to applicable area guidelines. Additional basic amenities may be facilitated through convergence with other government schemes.",
        "Bank or post office savings account details for receipt of assistance; MGNREGA Job Card details, where applicable; Aadhaar number and consent for identity verification and Aadhaar seeding as prescribed; mobile number, where available; beneficiary photograph captured during the official survey or registration process; household and family composition details; existing housing condition and deprivation information; proposed house-site and land details, where applicable; land allotment or ownership information where required under State procedures. Additional information or documents may be requested by the Gram Panchayat, survey officials or implementing authorities during verification.",
        "PMAY-G beneficiaries are identified through the prescribed rural household deprivation criteria, eligible SECC and Awaas+ lists, and updated surveys such as Awaas+ 2024, subject to applicable exclusion criteria and government targets. A household should contact its Gram Panchayat or the relevant rural development authority to check its inclusion or participate in an authorised survey when available. Household details and supporting information are collected through the prescribed process. The Gram Sabha and relevant authorities conduct verification and follow the applicable approval and appeal procedures. After final selection and sanction, financial assistance is released in instalments to the beneficiary's eligible bank or post office account through the prescribed payment system. Construction progress is monitored through the official PMAY-G system. Submission of an application or participation in a survey does not guarantee selection or sanction.",
        "Department of Rural Development, Ministry of Rural Development, Government of India",
        "https://pmayg.dord.gov.in/"
      ]
    );

    console.log("PMAY-G update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
