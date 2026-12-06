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
       WHERE id = 37
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Aarogya Lakshmi is a Government of Telangana nutrition programme implemented through the Women Development and Child Welfare Department and the Integrated Child Development Services (ICDS) network. It provides a freshly prepared nutritious one-full-meal service at Anganwadi Centres for eligible pregnant women and lactating mothers. The programme aims to improve maternal nutrition, reduce anaemia and undernutrition, encourage regular maternal health check-ups and support healthy birth outcomes. Anganwadi Workers and ASHA workers identify pregnant and lactating women in their service areas, facilitate early pregnancy registration and enrol eligible beneficiaries at Anganwadi Centres. The programme is delivered as a nutrition and health service rather than a direct cash-transfer benefit. Beneficiary identification and service delivery are subject to applicable ICDS guidelines.",
        "Eligible pregnant women and lactating mothers receive one freshly cooked nutritious meal through spot feeding at the Anganwadi Centre for 25 days in a month. The meal includes rice, dal, leafy vegetables or sambar and other vegetables. The programme's monthly food schedule includes 200 ml of milk and 30 eggs per beneficiary, with the prescribed menu arrangements for the Anganwadi working days. The programme also provides Iron and Folic Acid (IFA) supplementation through the health system, maternal nutrition counselling, regular weight monitoring and linkage with antenatal care and other maternal and child health services. The meal is intended to provide a substantial share of daily nutritional requirements, including energy, protein and calcium. Actual service delivery follows the department's approved menu and local Anganwadi schedule. The programme does not provide a direct cash payment to beneficiaries.",
        "The official programme guidelines do not prescribe a universal online document-upload checklist. For beneficiary identification and service registration, the following details or records may be requested by the Anganwadi Worker or health worker: Mother and Child Protection (MCP) Card; pregnancy registration or antenatal care (ANC) records; mother's name, age, address and contact details; Aadhaar card or other accepted identity details where requested; local residence information to identify the appropriate Anganwadi service area; expected date of delivery and other maternal health details; and childbirth or postnatal information for lactating mothers. Additional health or identity records may be requested by the concerned Anganwadi Worker or department according to local registration and monitoring procedures. Beneficiaries should ask their local Anganwadi Centre for the current requirements rather than assuming that every listed record is mandatory.",
        "Pregnant women and lactating mothers should contact the nearest Anganwadi Centre and meet the Anganwadi Worker or ASHA worker to register for the programme. Anganwadi and health workers identify eligible women through household visits, pregnancy registration and local health records and facilitate enrolment at the centre. Pregnant women should complete pregnancy registration and obtain or update their Mother and Child Protection (MCP) Card during the relevant Village Health and Nutrition Day or through the health worker. The Anganwadi Worker records beneficiary details and explains the centre's meal schedule. Enrolled beneficiaries should attend the Anganwadi Centre to receive the freshly prepared one-full-meal service through spot feeding and associated nutrition services. Iron and Folic Acid supplementation is provided through the health system according to maternal health instructions. Anganwadi and health workers monitor maternal weight, nutrition and health-service participation. Beneficiaries should contact the Anganwadi Worker, ASHA worker or local Child Development Project Officer if registration or food distribution is unavailable. There is no separate individual cash-benefit application under this programme.",
        "Women Development and Child Welfare Department, Government of Telangana; Integrated Child Development Services (ICDS); Government of Telangana Arogya Lakshmi Operational Guidelines",
        "https://wdcw.tg.nic.in/Arogya_Lakshmi.html"
      ]
    );

    console.log("Aarogya Lakshmi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
