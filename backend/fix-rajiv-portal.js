require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET application_process = REPLACE(
         application_process,
         'https://tgobmmsnew.cgg.gov.in/',
         'https://tgobmms.cgg.gov.in/'
       )
       WHERE name = 'Rajiv Yuva Vikasam'
       RETURNING id, name, application_process, verification_status`
    );

    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();