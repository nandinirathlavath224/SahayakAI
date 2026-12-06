require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(`
      SELECT id, name, documents_required
      FROM schemes
      WHERE id IN (1, 19, 22, 27, 37)
      ORDER BY id
    `);

    for (const scheme of result.rows) {
      console.log("\n====================================");
      console.log(scheme.name);
      console.log("====================================");

      if (/^No (universal beneficiary|separate beneficiary|individual beneficiary)/i.test(scheme.documents_required || "")) {
        console.log("No individual document checklist prescribed.");
        continue;
      }

      const items = (scheme.documents_required || "")
        .split(";")
        .map(item => item.trim())
        .filter(Boolean);

      items.forEach((item, index) => {
        console.log(`${index + 1}. ${item}`);
      });
    }
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();
