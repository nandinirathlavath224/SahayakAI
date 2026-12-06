const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../../.env.local")
});

const pool = require("./db");

async function updateSchemeSchema() {
  try {
    console.log("Updating Sahayak AI scheme database...");

    await pool.query(`
      ALTER TABLE schemes
      ADD COLUMN IF NOT EXISTS government_level VARCHAR(20)
      DEFAULT 'State';

      UPDATE schemes
      SET government_level = CASE
        WHEN state_scope = 'ALL' THEN 'Central'
        ELSE 'State'
      END
      WHERE government_level IS NULL;

      DO $$
      BEGIN
        IF NOT EXISTS (
          SELECT 1
          FROM pg_constraint
          WHERE conname = 'schemes_government_level_check'
        ) THEN
          ALTER TABLE schemes
          ADD CONSTRAINT schemes_government_level_check
          CHECK (government_level IN ('Central', 'State'));
        END IF;
      END
      $$;

      CREATE INDEX IF NOT EXISTS idx_schemes_government_level
      ON schemes(government_level);
    `);

    console.log("Scheme database updated successfully!");

    const result = await pool.query(`
      SELECT id, name, government_level, state_scope
      FROM schemes
      ORDER BY id;
    `);

    console.table(result.rows);

  } catch (error) {
    console.error("Scheme database update failed:", error.message);
  } finally {
    await pool.end();
  }
}

updateSchemeSchema();