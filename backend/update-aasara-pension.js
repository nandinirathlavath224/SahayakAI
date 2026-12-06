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
       WHERE id = 20
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Aasara Pension is a Telangana Government social security programme providing monthly financial assistance to eligible vulnerable residents, including senior citizens, widows, persons with disabilities, handloom weavers, toddy tappers, HIV/AIDS patients, beedi workers, single women and filaria patients. Eligibility depends on the beneficiary category, applicable age or occupational or medical conditions, household socio-economic criteria and government verification. Household income, landholding and asset-based exclusion conditions also apply.",
        "Under Telangana Government G.O.Ms.No.34 dated 28-05-2019, the enhanced monthly pension is Rs. 2,016 for eligible senior citizens, widows, handloom weavers, toddy tappers, HIV/AIDS patients, beedi workers, single women and filaria patients. Eligible persons with disabilities receive Rs. 3,016 per month. Pension is provided monthly subject to eligibility, sanction and continuing government instructions. The official Aasara beneficiary dashboard provides live category-wise beneficiary information.",
        "Recent passport-size photograph; Aadhaar card or Aadhaar number; savings bank or post-office account number and IFSC code; age proof such as birth certificate, electoral roll or accepted identity document where applicable; husband's death certificate for widow applicants; SADAREM disability certificate for persons with disabilities; occupation or membership proof for eligible handloom weavers and toddy tappers; prescribed medical certificate or evidence for HIV/AIDS and filaria categories; and any additional category-specific documents requested by the competent authority. Applicants should provide accurate bank details for pension disbursement.",
        "Eligible Telangana residents can check the Aasara Application service through the official MeeSeva App. Register or sign in, select Aasara Application, choose the applicable beneficiary category, enter applicant and family details, provide the requested documents and submit the application with any applicable service charge. The official MeeSeva FAQ currently identifies senior citizens, widows, persons with disabilities and beedi workers among the categories available through the app; other categories may have separate application arrangements. Applications are received and verified by the designated Gram Panchayat or municipal authorities. Rural applications are handled through the Gram Panchayat Secretary or designated village officials, while urban applications are handled by the concerned municipal authorities. The competent Mandal or municipal authority scrutinises eligibility and sanctions pensions according to government guidelines. Applicants can contact their Gram Panchayat, municipal office or District Rural Development Agency for assistance. Application submission does not guarantee pension approval. Existing beneficiaries can use the official Cheyutha/Aasara portal to search pension details and check beneficiary information.",
        "Government of Telangana, Panchayat Raj and Rural Development Department, Society for Elimination of Rural Poverty",
        "https://cheyutha.telangana.gov.in/SSPTG/UserInterface/Portal/GeneralSearch.aspx"
      ]
    );

    console.log("Aasara Pension update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
