require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env.local")
});

const pool = require("./db");

async function seedEligibility() {
  try {
    console.log("Adding scheme eligibility criteria...");

    const schemeId = 1;

    // Confirm that the scheme exists
    const scheme = await pool.query(
      "SELECT id, name FROM schemes WHERE id = $1",
      [schemeId]
    );

    if (scheme.rows.length === 0) {
      throw new Error("Scheme ID 1 was not found.");
    }

    const criteria = [
      {
        name: "Education level",
        operator: "is",
        value: "Post-matric education",
        description:
          "This scholarship category is intended for students pursuing post-matric education.",
        source:
          "Telangana ePASS - Government of Telangana"
      },
      {
        name: "Applicant category",
        operator: "includes_any",
        value: "SC, ST, BC, EBC, Minorities, and students with disabilities",
        description:
          "These applicant groups are covered by the Telangana ePASS post-matric scholarship services. Applicable departmental rules and individual scheme conditions must be checked.",
        source:
          "Telangana ePASS - Government of Telangana"
      }
    ];

    for (const criterion of criteria) {
      const existing = await pool.query(
        `SELECT id FROM scheme_eligibility
         WHERE scheme_id = $1 AND criterion_name = $2`,
        [schemeId, criterion.name]
      );

      if (existing.rows.length > 0) {
        console.log(`Already exists: ${criterion.name}`);
        continue;
      }

      await pool.query(
        `INSERT INTO scheme_eligibility (
          scheme_id,
          criterion_name,
          operator,
          criterion_value,
          description,
          source_reference
        )
        VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          schemeId,
          criterion.name,
          criterion.operator,
          criterion.value,
          criterion.description,
          "https://telanganaepass.cgg.gov.in/"
        ]
      );

      console.log(`Added: ${criterion.name}`);
    }

    console.log("\nEligibility criteria added successfully!");

  } catch (error) {
    console.error("Eligibility insertion failed:", error.message);

  } finally {
    await pool.end();
  }
}

seedEligibility();