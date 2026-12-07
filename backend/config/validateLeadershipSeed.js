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

async function validateAllSeeds() {
  let client;
  let transactionStarted = false;

  try {
    console.log("\nStarting Leadership Schemes validation...\n");

    client = await pool.connect();

    await client.query("BEGIN");
    transactionStarted = true;

    for (const seed of seedFiles) {
      console.log(`Validating ${seed.name} Government...`);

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

      console.log(`${seed.name}: ${actualCount} records found`);

      if (actualCount !== seed.expectedCount) {
        throw new Error(
          `${seed.name}: Expected ${seed.expectedCount}, found ${actualCount}`
        );
      }

      console.log(`${seed.name} validation successful!\n`);
    }

    await client.query("ROLLBACK");
    transactionStarted = false;

    console.log("--------------------------------");
    console.log("ALL THREE SQL FILES VALIDATED!");
    console.log("Revanth Reddy: 10 schemes");
    console.log("KCR: 14 schemes");
    console.log("Narendra Modi: 14 schemes");
    console.log("Total expected records: 38");
    console.log("ROLLBACK successful.");
    console.log("No records were permanently inserted.");
    console.log("--------------------------------");

  } catch (error) {
    console.error("\nValidation failed:", error.message);

    if (client && transactionStarted) {
      await client.query("ROLLBACK");
      transactionStarted = false;
      console.log("Transaction rolled back.");
    }

    process.exitCode = 1;

  } finally {
    if (client) {
      client.release();
    }

    await pool.end();
  }
}

validateAllSeeds();