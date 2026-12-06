require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function checkUrl(url) {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(12000)
    });

    return {
      status: response.status,
      finalUrl: response.url,
      result: response.ok ? "RESPONDING" : "CHECK MANUALLY"
    };
  } catch (error) {
    return {
      status: "No response",
      finalUrl: url,
      result: "CHECK MANUALLY",
      error: error.cause?.code || error.name
    };
  }
}

async function main() {
  try {
    const result = await pool.query(
      "SELECT id, name, source_url FROM schemes ORDER BY id"
    );

    for (const scheme of result.rows) {
      const url = scheme.source_url?.trim();

      console.log(`\n${scheme.id}. ${scheme.name}`);

      if (!url) {
        console.log("MISSING URL");
        continue;
      }

      console.log(await checkUrl(url));
    }
  } catch (error) {
    console.error(error.message);
  } finally {
    await pool.end();
  }
}

main();
