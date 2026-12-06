require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET verification_status = 'unverified',
           last_verified_at = NULL
       WHERE id = 1
       RETURNING id, name, verification_status, last_verified_at`
    );

    console.table(result.rows);
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
