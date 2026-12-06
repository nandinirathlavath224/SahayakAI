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
       WHERE id = 26
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Shram Yogi Maan-dhan (PM-SYM) is a voluntary and contributory Central Government pension scheme launched to provide old-age protection to eligible unorganised-sector workers. Indian citizens aged 18 to 40 years with a monthly income of Rs. 15,000 or less may join if they are not covered by EPFO, ESIC or NPS (Government-funded) and are not income-tax payers. Eligible occupations include street vendors, domestic workers, agricultural labourers, construction workers, rickshaw pullers, weavers, fishermen, beedi workers, artisans and other notified unorganised-sector occupations.",
        "Eligible subscribers receive an assured monthly pension of Rs. 3,000 after attaining 60 years of age, subject to scheme conditions and regular contributions. The scheme follows a 50:50 contribution model: the subscriber pays a monthly contribution based on the age of entry, and the Central Government makes an equal matching contribution. The subscriber's monthly contribution ranges from Rs. 55 at age 18 to Rs. 200 at age 40. If the subscriber dies while receiving the pension, the eligible spouse receives 50 percent of the pension as family pension under the scheme rules. The scheme is voluntary and contributory, and pension entitlement depends on compliance with its contribution and eligibility conditions.",
        "Aadhaar card or Aadhaar number; savings bank account or Jan Dhan account passbook showing account number and IFSC; active mobile number; date-of-birth details; occupation and income information for eligibility self-declaration; spouse details where applicable; nominee name and relationship details; and consent for automatic monthly contribution deduction from the linked bank account. The first contribution amount must be paid during enrolment. Applicants should carry the original Aadhaar and bank passbook for verification at the Common Service Centre.",
        "Eligible unorganised-sector workers can enrol through a nearby Common Service Centre (CSC) or self-enrol through the official Maandhan portal. Visit the CSC with Aadhaar, an active mobile number and savings bank or Jan Dhan account details. Complete the registration and eligibility self-declaration, provide occupation and date-of-birth information, complete the required Aadhaar authentication and confirm the monthly contribution based on entry age. Pay the first contribution and authorise automatic monthly deductions from the bank account. After successful registration, retain the PM-SYM enrolment acknowledgement and account details. Eligible workers can also use the official Maandhan portal for self-enrolment. Subscribers should maintain sufficient account balance for regular contributions and follow the official scheme procedures for contribution defaults, restoration, exit or family pension claims. Enrolment is subject to eligibility verification and scheme rules.",
        "Ministry of Labour and Employment, Government of India; e-Shram; Life Insurance Corporation of India",
        "https://maandhan.in/"
      ]
    );

    console.log("PM-SYM update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
