require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET
         description = $1,
         benefits = $2,
         documents_required = $3,
         application_process = $4,
         source_name = $5,
         source_url = $6
       WHERE id = 22
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Poshan Shakti Nirman (PM POSHAN), formerly known as the Mid-Day Meal Scheme, is a Centrally Sponsored school nutrition programme implemented by the Ministry of Education in partnership with State Governments and Union Territory Administrations. It provides one hot-cooked nutritious meal on school working days to eligible children enrolled in Bal Vatika in government primary schools and classes I to VIII in Government and Government-aided schools. Its objectives include improving child nutrition, supporting school attendance and encouraging regular participation in education.",
        "Eligible children receive one hot-cooked meal on school working days without discrimination based on gender or social category. Primary and Bal Vatika meal norms provide 450 kcal and 12 grams of protein per child per day, using prescribed food quantities including 100 grams of food grains, 20 grams of pulses, 50 grams of vegetables and 5 grams of oil or fat. Upper primary norms provide 700 kcal and 20 grams of protein, using 150 grams of food grains, 30 grams of pulses, 75 grams of vegetables and 7.5 grams of oil or fat. States and UTs may determine locally suitable menus within the prescribed nutrition and food norms. The programme aims to improve nutritional status and support school enrolment, attendance and retention.",
        "No separate beneficiary application or individual document checklist is prescribed for PM POSHAN. Children must be enrolled in an eligible Government or Government-aided school and attend school to receive meals under the scheme. The school maintains student admission and enrolment records, class details and attendance records for implementation and monitoring. Additional admission documents, if any, are governed by the applicable school admission rules rather than a separate PM POSHAN application.",
        "Parents or guardians should enrol the child in an eligible Government or Government-aided school offering PM POSHAN. Contact the school Headmaster or Principal to confirm the child's enrolment, class eligibility and meal arrangements. The school identifies eligible enrolled children through its admission and attendance records and provides one hot-cooked meal on school working days. School authorities arrange food procurement, preparation, hygiene, meal distribution and programme monitoring in accordance with Ministry of Education guidelines and State Government instructions. Parents do not need to submit a separate PM POSHAN application to receive the meal. For complaints or meal-related issues, contact the school Headmaster, local education authorities or the District Education Office.",
        "Department of School Education and Literacy, Ministry of Education, Government of India",
        "https://pmposhan.education.gov.in/"
      ]
    );

    console.log("PM POSHAN update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
