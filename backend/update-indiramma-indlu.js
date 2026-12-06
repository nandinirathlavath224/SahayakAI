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
       WHERE id = 18
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Indiramma Indlu is a Telangana Government housing scheme providing financial assistance to eligible houseless and economically weaker families to construct permanent houses. Under G.O.Ms.No.7 dated 09-03-2024, eligible BPL households identified using Food Security Cards may be considered if they have their own house site or a site provided by the Government. Beneficiaries must reside in the concerned village or Urban Local Body. Eligible households may include those living in huts, thatched or semi-permanent houses and rented houses, subject to government verification and selection.",
        "Eligible sanctioned beneficiaries receive Rs. 5,00,000 as 100 percent housing construction assistance. The minimum house size is 400 square feet and the house must have an RCC roof, kitchen and toilet. Assistance is released in four construction-linked stages: Rs. 1,00,000 at basement level, Rs. 1,00,000 at roof level/walling, Rs. 2,00,000 after roof casting and Rs. 1,00,000 after completion. Payments are made directly to the beneficiary account through the Aadhaar Payment Bridge System under DBT after the required physical verification and approval.",
        "White Food Security Card or accepted ration card for BPL household verification; Aadhaar card or accepted identity details; Praja Palana application acknowledgement or beneficiary application details, if available; house-site ownership documents or Pattadar Passbook where applicable; government house-site allotment details where a site is provided by the Government; bank passbook first page and account details for DBT; Telangana village or Urban Local Body residence details; and current house details or photographs where required for official field verification. Additional documents may be requested by the Housing Department or district authorities.",
        "Applications received under Praja Palana are considered for the scheme. Previously identified household lists and applications are checked by verification teams constituted by the District Collector. Authorities verify BPL status, residence, housing condition and availability of an eligible house site or government-provided site. Eligible lists are placed before the Gram Sabha or Ward Sabha for approval. The District Collector sanctions houses to approved beneficiaries and individual sanction orders are issued through designated field officials. Beneficiaries construct houses under Beneficiary Led Construction mode. Officials physically verify the basement, roof-level walling, roof casting and completion stages. After approval of each stage, the corresponding instalment is transferred directly to the beneficiary account through DBT. Applicants should check the official portal or contact the local Gram Panchayat, municipal office or Housing Department for current beneficiary lists and instructions. Application or survey alone does not guarantee sanction.",
        "Government of Telangana, Transport Roads and Buildings Department, Telangana State Housing Corporation",
        "https://indirammaindlu.telangana.gov.in/"
      ]
    );

    console.log("Indiramma Indlu update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
