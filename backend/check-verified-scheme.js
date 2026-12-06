require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `SELECT id, name, verification_status, last_verified_at,
              source_name, source_url
       FROM schemes
       WHERE verification_status = 'verified'`
    );

    console.table(result.rows);
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();
