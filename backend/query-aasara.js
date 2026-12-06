require("dotenv").config({ path: "../.env.local" });

const pool = require("./config/db");

async function main() {
    try {
        const result = await pool.query(
            "SELECT id, name, documents_required FROM schemes WHERE LOWER(name) LIKE $1",
            ["%aasara%"]
        );

        console.log("\nAASARA SCHEME RECORD:");
        console.log(result.rows);
    } catch (error) {
        console.error("Database error:", error.message);
    } finally {
        await pool.end();
    }
}

main();
