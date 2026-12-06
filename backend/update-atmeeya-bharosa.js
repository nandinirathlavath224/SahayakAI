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
       WHERE id = 15
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Indiramma Atmeeya Bharosa is a Telangana State Government livelihood assistance scheme for eligible landless agricultural labour households. It was launched on 26 January 2025 to provide financial support to qualifying rural households registered under MGNREGS, subject to the prescribed work-day and beneficiary verification requirements.",
        "Provides Rs. 12,000 annually to each eligible family in two instalments of Rs. 6,000 each to support livelihoods. Assistance is subject to beneficiary identification, verification and applicable government guidelines.",
        "Photocopy of the MGNREGS Job Card; photocopy of Aadhaar card; photocopy of White Ration Card; first page of the bank passbook showing the beneficiary's bank account details; and any additional documents requested by the Gram Panchayat or competent government authority during verification.",
        "The intended beneficiaries are landless agricultural labour households registered under MGNREGS job card households, with at least one qualifying household member having completed 20 days of work under MGNREGS during financial year 2023-24, as specified in the published scheme information. The scheme information initially lists operation in 32 districts, excluding Hyderabad. Individuals can submit their applications at the Gram Sabha through the Gram Panchayat along with photocopies of the MGNREGS Job Card, Aadhaar card, White Ration Card and first page of the bank passbook. The concerned Panchayat Raj and Rural Development authorities identify and verify eligible households. Financial assistance is released in two instalments after beneficiary approval. Contact the Gram Panchayat or Mandal Parishad Development Officer for current beneficiary-list and application instructions. Submission does not guarantee approval.",
        "Commissioner, Rural Development Department, Government of Telangana",
        "https://tslsa.telangana.gov.in/pdf/poverty-alleviation-govt-schemes.pdf"
      ]
    );

    console.log("Indiramma Atmeeya Bharosa update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
