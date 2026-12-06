require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
    try {
        const documents = [
            "Certificate of Vending (CoV), Identity Card or Letter of Recommendation (LoR) issued by ULB/TVC",
            "Aadhaar Card",
            "Voter Identity Card (only for eligible vendors from Assam and Meghalaya who do not have Aadhaar)",
            "Savings Bank Account Passbook or Bank Statement",
            "Valid and unique UPI ID linked to the applicant's bank account"
        ].join("; ");

        const result = await pool.query(
            `UPDATE schemes
             SET documents_required = $1
             WHERE id = $2 AND name = $3
             RETURNING id, name, documents_required`,
            [documents, 3, "PM SVANidhi"]
        );

        console.log("UPDATED SCHEME:");
        console.log(result.rows);
    } catch (error) {
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

main();
