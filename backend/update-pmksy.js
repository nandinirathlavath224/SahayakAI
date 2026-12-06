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
       WHERE id = 23
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Krishi Sinchai Yojana (PMKSY) is a Government of India irrigation development programme aimed at improving access to irrigation water, expanding irrigated area and increasing water-use efficiency. Its major components include Accelerated Irrigation Benefit Programme, Har Khet Ko Pani, Per Drop More Crop and Watershed Development. The Per Drop More Crop component promotes micro-irrigation such as drip and sprinkler systems. In Telangana, the farmer-facing micro-irrigation programme is implemented through the Telangana Micro Irrigation Project (TGMIP), with Per Drop More Crop currently implemented under the Rashtriya Krishi Vikas Yojana framework. The applicable component, eligibility and assistance depend on the intervention and current government guidelines.",
        "Eligible farmers may receive government assistance for approved micro-irrigation systems such as drip irrigation, mini sprinklers and other permitted sprinkler systems through Telangana's micro-irrigation programme. These systems help improve water-use efficiency, deliver water closer to crop root zones and support efficient irrigation management. Subsidy rates and beneficiary contributions depend on farmer category, landholding, irrigation system, approved unit costs, current annual guidelines and availability of funds. Other PMKSY components support irrigation infrastructure, water harvesting, watershed development and improved water distribution through approved government projects. Assistance is subject to technical approval and applicable programme conditions.",
        "Aadhaar card or Aadhaar number; Pattadar Passbook or accepted land ownership and landholding records; PPB number; Aadhaar-linked mobile number for OTP verification; bank account details and proof where required for direct benefit transfer or registration; caste certificate for SC, ST or BC applicants where applicable; survey number, land extent and crop details; photograph; and additional technical documents requested during inspection. Depending on the intervention, authorities may request water-source details, borewell information, electricity connection details, land lease or ownership consent documents, soil and water analysis reports and other declarations. The exact document checklist depends on the selected component and current Telangana registration instructions.",
        "For Telangana micro-irrigation assistance, farmers can register through an authorised MeeSeva centre or the Telangana Horticulture Department's TGMIP online portal. Select the farmer registration option, provide the PPB and Aadhaar details, complete OTP verification using the Aadhaar-linked mobile number and upload the required land and category documents. Submit the application and retain the registration details. Department officials conduct preliminary field inspection and verify the proposed land, water source and irrigation requirements. The application undergoes technical scrutiny and approval according to the current guidelines and available funds. After approval, the farmer follows the prescribed supplier selection, installation, inspection and completion process. Subsidy assistance is processed according to the approved system and applicable rules. Farmers can track application status through the official TGMIP farmer portal or contact the District Horticulture Officer. Other PMKSY components may follow separate department and project-based application procedures. Registration does not guarantee approval or subsidy.",
        "Department of Agriculture and Farmers Welfare, Government of India; Department of Horticulture, Government of Telangana",
        "https://horticulturedept.telangana.gov.in/HorticultureTelangana/NewHome.aspx"
      ]
    );

    console.log("PMKSY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
