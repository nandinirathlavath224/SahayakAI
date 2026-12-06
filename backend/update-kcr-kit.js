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
       WHERE id = 39
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "KCR Kit Scheme was a Government of Telangana maternal and newborn welfare programme launched in 2017 to encourage institutional deliveries, support maternal health and provide essential newborn-care items. Under the original programme, eligible pregnant women receiving services through public health institutions could receive financial assistance and a newborn care kit following delivery at a government health facility. The historical programme generally covered a maximum of two deliveries and linked benefits to pregnancy registration, antenatal check-ups, institutional delivery and newborn immunisation milestones. The scheme was implemented through the Health, Medical and Family Welfare Department. IMPORTANT CURRENT-STATUS NOTE: Telangana's 2026-27 budget lists zero allocation under the KCR Kit-Amma Vodi budget head. The historical scheme benefits are therefore not represented as currently available or open for fresh applications. Applicants should confirm the present status with a government hospital or the District Medical and Health Officer before relying on any benefit.",
        "HISTORICAL BENEFITS UNDER THE ORIGINAL SCHEME: Financial assistance of Rs. 12,000 for the birth of a boy and Rs. 13,000 for the birth of a girl, including the additional Rs. 1,000 girl-child amount. The assistance was paid in stages linked to pregnancy registration and antenatal check-ups, delivery in a public health institution and prescribed newborn immunisation milestones. A newborn care kit containing approximately 16 essential items was also provided after eligible institutional delivery. Items included baby clothes, mother and child soaps, baby oil, baby powder, mosquito net, diapers, towels, napkins, a baby bed and other newborn-care products. The historical programme aimed to support maternal nutrition, compensate for wage loss, encourage government-hospital deliveries and improve newborn care. These are historical programme benefits and must not be treated as a confirmed current entitlement: the Telangana 2026-27 budget lists zero allocation under the KCR Kit-Amma Vodi budget head. Current availability and any successor arrangements must be confirmed with the Health Department.",
        "For historical beneficiary registration and record verification, the following documents and details were generally used: mother's Aadhaar card or accepted identity details; Mother and Child Protection (MCP) Card; pregnancy registration and antenatal care records; mother's name, age, residential address and mobile number; Last Menstrual Period (LMP) date and expected delivery date; bank passbook or account number and IFSC for historical DBT payments; government hospital or Public Health Centre registration details; antenatal check-up records; institutional delivery and discharge records; newborn baby's birth details; prescribed immunisation records; and any additional identity or health documents requested by the government hospital or Health Department. This is a historical reference checklist, not confirmation of a currently open application process. Applicants should ask the local government health facility which records are presently required for available maternal and newborn services.",
        "The original KCR Kit programme accepted beneficiary registration through government hospitals, Primary Health Centres and authorised public-health workers such as ASHA workers and Auxiliary Nurse Midwives (ANMs). Pregnancy details, Aadhaar and bank information were recorded by authorised health-facility staff or data-entry personnel. Eligible beneficiaries were expected to attend antenatal check-ups, complete the prescribed pregnancy registration and deliver at an eligible public health institution. Historical financial instalments were linked to pregnancy registration and check-ups, institutional delivery and newborn immunisation milestones, with the newborn kit distributed after eligible delivery. The scheme's current implementation must not be assumed from these historical procedures. Telangana's 2026-27 budget lists zero allocation under the KCR Kit-Amma Vodi budget head. Women seeking current maternity support should contact their nearest government hospital, PHC, ANM or District Medical and Health Officer to confirm available maternal healthcare, transport, nutrition and newborn services and whether any replacement or continuation benefit is operating. Do not promise a KCR Kit, Rs. 12,000 or Rs. 13,000 payment without current written confirmation from the department.",
        "Health, Medical and Family Welfare Department, Government of Telangana; Telangana District Government scheme information; Telangana Budget 2026-27",
        "https://hyderabad.telangana.gov.in/scheme/kcr-kit/"
      ]
    );

    console.log("KCR Kit Scheme update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
