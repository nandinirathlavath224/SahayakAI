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
       WHERE id = 28
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Prime Minister's Employment Generation Programme (PMEGP) is a Central Government credit-linked subsidy scheme administered by the Ministry of Micro, Small and Medium Enterprises and implemented nationally through the Khadi and Village Industries Commission (KVIC). It supports eligible individuals and other permitted applicants in establishing new viable micro-enterprises in the non-farm sector. Applicants must generally be above 18 years of age. There is no income ceiling for assistance. For new projects costing above Rs. 10 lakh in manufacturing or Rs. 5 lakh in service/business, at least an VIII-standard pass educational qualification is required. Only one member of a family may receive assistance under the scheme.",
        "For new enterprises, the maximum project cost eligible for margin-money subsidy is Rs. 50 lakh in manufacturing and Rs. 20 lakh in service/business. General-category beneficiaries contribute 10 percent of project cost and may receive margin-money subsidy of 15 percent in urban areas or 25 percent in rural areas. Special-category beneficiaries, including SC, ST, OBC, minorities, women, ex-servicemen, transgender persons and persons with disabilities, generally contribute 5 percent and may receive subsidy of 25 percent in urban areas or 35 percent in rural areas. The remaining eligible project finance is provided through a bank loan subject to bank appraisal and sanction. Margin-money subsidy is back-ended and subject to scheme conditions, verification, lock-in and adjustment against the loan. It is not an immediate cash grant to the applicant.",
        "Aadhaar card or accepted identity details; PAN card; recent passport-size photograph; active mobile number and contact details; bank account details; Detailed Project Report or business project report; educational qualification certificate where the project cost crosses the prescribed threshold; caste or community certificate for applicants claiming relevant reserved-category benefits; special-category certificate where applicable; rural-area certificate or other accepted location evidence where applicable; EDP training certificate if already completed or required; and registration, authorisation and resolution documents for eligible institutional applicants such as societies, trusts, cooperatives or self-help groups. The financing bank or implementing agency may request additional documents, quotations, licences, registrations and financial details according to the proposed activity.",
        "Apply through the official PMEGP e-portal or obtain assistance from the nearest KVIC, KVIB or District Industries Centre (DIC). Register as an eligible individual or permitted institutional applicant, select the implementing agency, enter applicant and proposed enterprise details, select the project activity and upload the required documents and Detailed Project Report. Submit the application for scrutiny by the implementing agency and financing bank. The bank independently assesses project viability, applicant contribution and repayment capacity before deciding whether to sanction the loan. Complete mandatory Entrepreneurship Development Programme training unless exempted under applicable guidelines. After sanction and fulfilment of required conditions, the bank processes the loan and the implementing agency arranges the eligible margin-money subsidy according to scheme rules. Subsidy is subject to fund availability, physical verification, applicable lock-in and adjustment conditions. Only eligible new projects qualify for first-time assistance; projects involving prohibited activities, projects without eligible capital expenditure and applications that do not satisfy scheme conditions may be rejected. Submission does not guarantee loan sanction or subsidy.",
        "Ministry of Micro, Small and Medium Enterprises, Government of India; Khadi and Village Industries Commission",
        "https://pmegp.msme.gov.in/Home/HomePage"
      ]
    );

    console.log("PMEGP update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
