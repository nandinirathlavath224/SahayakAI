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
       WHERE id = 9
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Ujjwala Yojana provides deposit-free LPG connections to eligible adult women from poor households to improve access to clean cooking fuel. Applicants must satisfy the prescribed household eligibility requirements.",
        "Eligible beneficiaries receive a deposit-free LPG connection covering applicable security deposits and connection equipment. The scheme provides the first LPG refill and a stove (hotplate) free of cost. Applicants can choose an eligible 14.2 kg or 5 kg cylinder connection, subject to scheme provisions.",
        "Completed PMUY Know Your Customer (KYC) application form with recent photograph and signature; applicant's Aadhaar card as proof of identity; Aadhaar cards of all adult family members listed in the ration card or accepted family composition document; latest ration card or other accepted Central or State Government family composition document; current address proof if the address differs from Aadhaar address; applicant's bank passbook copy or cancelled cheque showing account number and IFSC; prescribed deprivation declaration for poor household eligibility; prescribed self-declaration for migrant applicants, where applicable.",
        "The applicant must be a woman aged 18 years or above, belong to a poor household and satisfy the prescribed deprivation declaration requirements. The household must not have an existing LPG connection registered in the name of any family member listed in the family composition document. Apply online through the official PMUY portal or submit the application directly at an LPG distributor. A Common Service Centre can also assist with online submission. Submit the prescribed KYC form, Aadhaar details, family composition proof, bank details and deprivation declaration. Complete the required verification and pre-installation inspection. The connection is released after approval under the applicable scheme guidelines.",
        "Ministry of Petroleum and Natural Gas, Government of India",
        "https://www.pmuy.gov.in/ujjwala2.html"
      ]
    );

    console.log("PMUY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
