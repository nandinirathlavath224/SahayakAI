require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env.local")
});

const pool = require("./db");

async function inspectDatabase() {
  try {
    const tables = ["schemes", "scheme_eligibility"];

    for (const table of tables) {
      console.log(`\n========== ${table.toUpperCase()} TABLE ==========`);

      const result = await pool.query(
        `SELECT column_name, data_type
         FROM information_schema.columns
         WHERE table_schema = $1
         AND table_name = $2
         ORDER BY ordinal_position`,
        ["public", table]
      );

      console.table(result.rows);

      const countResult = await pool.query(
        `SELECT COUNT(*) FROM public."${table}"`
      );

      console.log("Total records:", countResult.rows[0].count);
    }

    console.log("\nDatabase inspection completed!");

  } catch (error) {
    console.error("Database inspection failed:", error.message);

  } finally {
    await pool.end();
  }
}

inspectDatabase();