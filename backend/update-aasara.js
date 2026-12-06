require("dotenv").config({ path: "../.env.local" });

const pool = require("./config/db");

async function main() {
    try {
        const documents = [
            "Applicant photograph",
            "Aadhaar number",
            "Bank or post office savings account number / IFSC code",
            "Age certificate",
            "Husband's death certificate (widow applicants only)",
            "SADAREM certificate (applicants with disabilities only)",
            "Medical certificate from concerned hospital (HIV/AIDS pension applicants only)"
        ].join("; ");

        const result = await pool.query(
            `UPDATE schemes
             SET documents_required = $1
             WHERE id = $2 AND name = $3
             RETURNING id, name, documents_required`,
            [documents, 20, "Aasara Pension"]
        );

        console.log("\nUPDATED SCHEME:");
        console.log(result.rows);
    } catch (error) {
        console.error("Database error:", error.message);
    } finally {
        await pool.end();
    }
}

main();
