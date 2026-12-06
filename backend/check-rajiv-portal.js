require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `SELECT id, name, source_url, application_process
       FROM schemes
       WHERE name ILIKE '%Rajiv Yuva Vikasam%'`
    );

    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();