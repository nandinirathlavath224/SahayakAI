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
       WHERE id = 10
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "PM Vishwakarma is a Central Sector Scheme supporting traditional artisans and craftspeople who work with their hands and tools in one of 18 notified traditional trades in the unorganised sector on a self-employment basis.",
        "Provides recognition through a PM Vishwakarma Certificate and ID Card; basic training of 5–7 days and advanced training of 15 days or more with a stipend of Rs. 500 per training day; toolkit incentive of up to Rs. 15,000 through e-vouchers; collateral-free Enterprise Development Loans of up to Rs. 3 lakh in two tranches of Rs. 1 lakh and Rs. 2 lakh at a concessional interest rate of 5%, subject to eligibility and lending conditions; digital transaction incentive of Rs. 1 per eligible transaction up to 100 transactions per month; and marketing and market-linkage support.",
        "Aadhaar number and Aadhaar-based biometric authentication; Aadhaar-linked mobile number for registration and OTP communication where applicable; bank account details; ration card or accepted family composition details; Aadhaar details of family members where required if a ration card is unavailable; details of the applicant's traditional trade and occupation; and any additional information required during official verification.",
        "The applicant must generally be at least 18 years old and actively engaged in one of the 18 notified traditional trades as a self-employed artisan or craftsperson in the unorganised sector. Only one member of a family, comprising husband, wife and unmarried children, can register. Government employees and their family members are not eligible. Applicants generally must not have availed similar self-employment or business-development loans during the previous five years, subject to scheme exceptions. Registration is carried out through a Common Service Centre (CSC) using Aadhaar-based biometric authentication on the PM Vishwakarma portal. The application undergoes verification at the Gram Panchayat or Urban Local Body level, vetting and recommendation by the District Implementation Committee, and approval by the Screening Committee. After approval, eligible beneficiaries can receive recognition and access applicable skill training, toolkit incentives, credit support and marketing assistance. Loans are subject to eligibility and lending conditions.",
        "Ministry of Micro, Small and Medium Enterprises, Government of India",
        "https://pmvishwakarma.gov.in/"
      ]
    );

    console.log("PM Vishwakarma update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
