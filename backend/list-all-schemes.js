require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
    try {
        const result = await pool.query(
            "SELECT id, name, documents_required FROM schemes ORDER BY id"
        );
        console.table(result.rows);
    } catch (error) {
        console.error(error.message);
    } finally {
        await pool.end();
    }
}

main();
