const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../../.env.local")
});

const pool = require("./db");

const seedFiles = [
  {
    name: "Revanth Reddy",
    governmentKey: "revanth_reddy",
    file: "leadership_schemes_seed.sql",
    expectedCount: 10
  },
  {
    name: "KCR",
    governmentKey: "kcr",
    file: "kcr_schemes_seed.sql",
    expectedCount: 14
  },
  {
    name: "Narendra Modi",
    governmentKey: "narendra_modi",
    file: "narendra_modi_schemes_seed.sql",
    expectedCount: 14
  }
];

async function importLeadershipSchemes() {
  let client;
  let transactionStarted = false;

  try {
    console.log("\nStarting Leadership Schemes import...\n");

    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    for (const seed of seedFiles) {
      console.log(`Importing ${seed.name} Government schemes...`);

      const seedPath = path.join(
        __dirname,
        "../data",
        seed.file
      );

      if (!fs.existsSync(seedPath)) {
        throw new Error(`File not found: ${seed.file}`);
      }

      const seedSQL = fs.readFileSync(seedPath, "utf8");

      await client.query(seedSQL);

      const result = await client.query(
        `
        SELECT COUNT(*) AS total
        FROM leadership_schemes
        WHERE government_key = $1
        `,
        [seed.governmentKey]
      );

      const actualCount = Number(result.rows[0].total);

      console.log(
        `${seed.name}: ${actualCount} records in database`
      );

      if (actualCount !== seed.expectedCount) {
        throw new Error(
          `${seed.name}: Expected ${seed.expectedCount}, found ${actualCount}`
        );
      }

      console.log(`${seed.name} import verified!\n`);
    }

    await client.query("COMMIT");
    transactionStarted = false;

    console.log("--------------------------------");
    console.log("IMPORT COMPLETED SUCCESSFULLY!");
    console.log("Revanth Reddy: 10 schemes");
    console.log("KCR: 14 schemes");
    console.log("Narendra Modi: 14 schemes");
    console.log("Total schemes verified: 38");
    console.log("Database transaction committed.");
    console.log("--------------------------------");

  } catch (error) {
    console.error("\nImport failed:", error.message);

    if (client && transactionStarted) {
      await client.query("ROLLBACK");
      transactionStarted = false;

      console.log("Transaction rolled back.");
      console.log("No partial import was committed.");
    }

    process.exitCode = 1;

  } finally {
    if (client) {
      client.release();
    }

    await pool.end();
  }
}

importLeadershipSchemes();