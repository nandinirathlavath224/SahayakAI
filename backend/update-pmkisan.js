require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET
         documents_required = $1,
         application_process = $2
       WHERE id = 4
       RETURNING id, name, documents_required,
                 application_process, verification_status`,
      [
        "Aadhaar number for identity authentication; bank account number and IFSC/MICR code; farmer's and spouse's name and date of birth; land ownership records as maintained by the State/UT Government; mobile number and other bank mandate information where required; mandatory e-KYC for registered beneficiaries. e-KYC can be completed through OTP, biometric authentication or face authentication.",
        "Farmers can register through the official PM-KISAN portal, mobile application or a Common Service Centre (CSC). State/UT authorities verify eligibility and upload beneficiary details. The system validates Aadhaar and bank details before approval and payment processing. Registered beneficiaries should complete mandatory e-KYC and use the official portal's Know Your Status facility to check application and payment status."
      ]
    );

    console.log("PM-KISAN update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
