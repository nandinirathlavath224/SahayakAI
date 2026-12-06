require("dotenv").config({
  path: require("path").resolve(__dirname, "../.env.local")
});

const pool = require("./config/db");

async function main() {
  try {
    const result = await pool.query(
      `UPDATE schemes
       SET description = $1,
           benefits = $2,
           documents_required = $3,
           application_process = $4,
           source_name = $5,
           source_url = $6
       WHERE id = 27
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Gram Sadak Yojana (PMGSY) is a Central Government rural road infrastructure programme implemented through State Governments. Its objective is to provide all-weather road connectivity to eligible unconnected rural habitations and improve important existing rural roads. It includes PMGSY-I for new connectivity, PMGSY-II for road upgradation, PMGSY-III for consolidation of important rural roads and PMGSY-IV for eligible previously unconnected habitations. It is an infrastructure programme, not an individual cash-benefit scheme.",
        "The programme develops all-weather rural roads and bridges, improving access to markets, schools, hospitals and essential services. PMGSY-IV has an approved target of connecting 25,000 previously unconnected habitations through approximately 62,500 km of roads, with an approved outlay of Rs. 70,125 crore. PMGSY-III has been extended up to March 2028 for eligible works. Selection depends on programme guidelines, surveys, technical standards and government approval. Benefits are community infrastructure improvements, not direct payments to individuals.",
        "No individual beneficiary application or personal document checklist is prescribed. Government project records may include habitation and population data, approved Core Network information, GIS surveys, road alignment maps, Detailed Project Reports, technical estimates, land availability records, Gram Panchayat consultation records, statutory clearances, tender records and quality inspection reports. Citizens reporting a road problem should provide the road location, village, mandal, district, issue description and photographs where possible.",
        "PMGSY projects are planned and implemented through the Ministry of Rural Development, National Rural Infrastructure Development Agency and State Rural Roads Development Agencies or designated Programme Implementation Units. Eligible habitations and roads are identified through surveys, Core Network planning and applicable phase guidelines. Technical authorities prepare Detailed Project Reports, obtain approvals and sanction works. Construction is followed by quality inspection and maintenance arrangements. Individuals cannot apply for personal financial assistance under PMGSY. Residents can report road defects, poor construction quality or delays through the Meri Sadak citizen-feedback application and track the feedback reference. In Telangana, rural development grievances can also be raised through the Rural Development Call Centre at 1800-200-1001. Project selection and grievance resolution remain subject to government authorities and applicable guidelines.",
        "Ministry of Rural Development, Government of India; National Rural Infrastructure Development Agency; Rural Development Department, Government of Telangana",
        "https://pmgsy.nic.in/"
      ]
    );

    console.log("PMGSY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
