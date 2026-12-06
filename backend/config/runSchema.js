const path = require("path");
const fs = require("fs");
const dotenv = require("dotenv");

// Load environment variables from project root
dotenv.config({
  path: path.resolve(__dirname, "../../.env.local")
});

// Import PostgreSQL connection
const pool = require("./db");

async function runSchema() {
  try {
    // Locate schema.sql
    const schemaPath = path.resolve(
      __dirname,
      "../data/schema.sql"
    );

    // Read SQL file
    const sql = fs.readFileSync(schemaPath, "utf8");

    console.log("Creating Sahayak AI database tables...");

    // Execute SQL commands
    await pool.query(sql);

    console.log("Database tables created successfully!");

    // Verify created tables
    const result = await pool.query(`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name;
    `);

    console.log("\nTables available in Neon PostgreSQL:");

    result.rows.forEach((row, index) => {
      console.log(`${index + 1}. ${row.table_name}`);
    });

  } catch (error) {
    console.error("Database setup failed:", error.message);
    process.exitCode = 1;

  } finally {
    await pool.end();
  }
}

runSchema();