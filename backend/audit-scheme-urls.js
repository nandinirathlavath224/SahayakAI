require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(`
      SELECT
        id,
        name,
        source_url,
        application_process
      FROM schemes
      ORDER BY id
    `);

    for (const scheme of result.rows) {
      const text = [
        scheme.source_url || "",
        scheme.application_process || ""
      ].join(" ");

      const urls = [...new Set(
        text.match(/https?:\/\/[^\s"'<>]+/g) || []
      )];

      console.log(`\nID: ${scheme.id} | ${scheme.name}`);
      console.log(urls.length ? urls.join("\n") : "No URLs found");
    }

    console.log(`\nTotal schemes checked: ${result.rows.length}`);
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();