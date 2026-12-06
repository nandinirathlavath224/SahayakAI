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
       WHERE id = 19
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Gruha Jyothi is a Telangana Government electricity subsidy scheme providing up to 200 units of free domestic electricity per month to eligible households. Eligibility requires a valid Food Security Card (White Ration Card), Aadhaar linkage and a domestic electricity service connection number. Applications must be received through Praja Palana or another approved channel and entered in the Praja Palana portal. The benefit is limited to one domestic service connection per household.",
        "Eligible households consuming up to and including 200 units of domestic electricity in a month receive a zero electricity bill for that month. If monthly consumption exceeds 200 units, regular electricity tariff charges apply. This is an electricity bill subsidy, not a cash payment. The Government of Telangana reimburses the distribution companies for the eligible subsidy.",
        "Valid Telangana Food Security Card or White Ration Card; applicant Aadhaar card and Aadhaar-linked Food Security Card details; latest domestic electricity bill showing the service connection number; domestic electricity service connection details; Praja Palana application acknowledgement or beneficiary registration details, if available; and registered mobile number for communication or verification where required. Additional documents may be requested by the electricity distribution company or designated government authority.",
        "Submit the Gruha Jyothi application through Praja Palana or another government-approved channel and ensure that the application details are entered in the Praja Palana portal. Provide the valid Food Security Card details, Aadhaar information and domestic electricity service connection number. Authorities verify the household and electricity connection details. The benefit is limited to one domestic service connection per household. Eligible households receive zero electricity bills for months in which domestic consumption is up to and including 200 units. Consumption above 200 units is charged at the applicable regular tariff. If an application contains an incorrect ration card number or electricity service connection number, contact the relevant electricity bill collection centre or approved government service centre to request correction. Applicants can contact their electricity distribution company or local electricity office for beneficiary and billing assistance. Application submission alone does not guarantee approval.",
        "Government of Telangana, Energy Department and Telangana State Electricity Regulatory Commission",
        "https://www.telangana.gov.in/government-initiatives/"
      ]
    );

    console.log("Gruha Jyothi update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
