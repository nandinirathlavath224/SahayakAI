require("dotenv").config({ path: "../.env.local" });
const pool = require("./config/db");

async function main() {
    try {
        const documents = [
            "Aadhaar card or applicable officially valid identity document",
            "Voter ID, PAN card or ration card (as applicable for identity verification)",
            "Address proof (if required under bank KYC rules)",
            "Passport-size photograph (if required by the bank)",
            "Completed and signed PMJDY account-opening form"
        ].join("; ");

        const result = await pool.query(
            `UPDATE schemes
             SET documents_required = $1
             WHERE id = $2 AND name = $3
             RETURNING id, name, documents_required`,
            [documents, 2, "Pradhan Mantri Jan Dhan Yojana"]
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
