require("dotenv").config({
  path: require("path").resolve(__dirname, "../../.env.local")
});

const pool = require("./db");

async function seedSchemes() {
  try {
    console.log("Adding verified government schemes...");

    const schemeName = "Telangana Post-Matric Scholarships";

    // Check whether the scheme already exists
    const existing = await pool.query(
      "SELECT id FROM schemes WHERE name = $1",
      [schemeName]
    );

    if (existing.rows.length > 0) {
      console.log("Scheme already exists. Skipping duplicate.");
      return;
    }

    const result = await pool.query(
      `INSERT INTO schemes (
        name,
        category,
        description,
        state_scope,
        benefits,
        documents_required,
        application_process,
        source_name,
        source_url,
        verification_status,
        last_verified_at,
        is_active
      )
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,NOW(),TRUE)
      RETURNING id, name`,
      [
        schemeName,
        "Education",

        "Telangana Post-Matric Scholarships support eligible students from specified welfare categories pursuing post-matric education. Eligibility depends on the applicable government rules, student category, income, course and other conditions.",

        "Telangana",

        "Eligible students may receive reimbursement of tuition fees and maintenance assistance according to the applicable government guidelines.",

        "Aadhaar details, caste certificate where applicable, income certificate, previous academic records, bonafide certificate and bank account details. Additional documents may be required by the relevant department.",

        "Students should register through the official Telangana ePASS portal, complete the applicable registration and authentication steps, submit required information and documents, and follow the verification process.",

        "Telangana ePASS - Government of Telangana",

        "https://telanganaepass.cgg.gov.in/",

        "verified"
      ]
    );

    console.log("Scheme added successfully!");
    console.table(result.rows);

  } catch (error) {
    console.error("Scheme insertion failed:", error.message);

  } finally {
    await pool.end();
  }
}

seedSchemes();