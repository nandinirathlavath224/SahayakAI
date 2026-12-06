require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      "SELECT * FROM schemes WHERE id = $1",
      [40]
    );

    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Inspection failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
