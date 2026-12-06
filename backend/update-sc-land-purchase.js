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
       WHERE id = 34
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "The Telangana SC Land Purchase Scheme is implemented through the Scheduled Castes Cooperative Development Corporation and district authorities to provide agricultural land to the poorest landless Scheduled Caste women belonging to agricultural labour families in rural areas. The Government purchases and assigns agricultural land to selected eligible beneficiaries to improve livelihood security and enable independent agricultural activity. Beneficiaries must generally belong to an SC household, be absolutely landless and depend on agricultural labour for their livelihood. Selection is subject to field verification, district-level scrutiny, land availability, Government allocation and applicable guidelines. Some district SC Corporation information specifies an age range of 18 to 60 years; applicants must confirm the age and other detailed conditions applicable in their district.",
        "Selected eligible landless SC women beneficiaries may receive up to 3 acres of agricultural land under the scheme with 100 percent subsidy, without requiring a bank loan or beneficiary contribution towards the approved land purchase assistance. The land is purchased by the Government and assigned to the selected beneficiary; the assistance is not a cash payment of the land value to the applicant. The scheme also provides for irrigation facilities, minor irrigation infrastructure and land-development support, depending on the nature of the land and approved requirements. Irrigation support may include borewells, tube wells, open wells, pumpsets, pipelines and energisation where sanctioned. One-year crop assistance may also be provided to eligible beneficiaries according to programme provisions. The exact land extent, facilities and assistance are subject to eligibility, land suitability, district selection, funds and Government approval.",
        "Applicant's Aadhaar card or other accepted identity proof; Scheduled Caste community or caste certificate issued by the competent authority; Telangana residence or nativity proof; ration card or Food Security Card and family details; income certificate where required by the district authorities; family landholding details and revenue records such as Pattadar Passbook, Record of Rights, pahani or landholding search results to establish landlessness; details or proof of agricultural labour and dependence on agriculture; bank passbook first page and account details where required for crop assistance or other approved support; recent passport-size photograph; completed Land Purchase Scheme application or beneficiary identification form prescribed by the district SC Corporation; and any additional family, residence, landlessness, field-enquiry or verification documents requested by the Tahsildar, District Collector or SC Corporation. Original documents may be required for verification. The local district authority should confirm the current checklist and any age or income conditions.",
        "Interested applicants should contact the local Mandal Revenue Office or Tahsildar and the District Scheduled Castes Cooperative Development Corporation to enquire whether beneficiary identification or applications are currently being accepted in their area. Obtain the prescribed application or registration instructions from the district authority or the official Land Purchase Scheme portal at http://lplds.cgg.gov.in/. Submit the applicant's identity, SC community certificate, residence and family details, ration card, available landholding records, agricultural labour information and other prescribed documents. Revenue officials conduct field enquiries and verify the family's caste, residence, landlessness and dependence on agricultural labour. The District SC Corporation and district administration scrutinise eligible cases and place beneficiary proposals before the competent authorities. After approval and subject to availability of suitable agricultural land and Government funds, the authorities identify and purchase land and assign it to the selected beneficiary. Irrigation, land development and one-year crop assistance may be arranged according to approved scheme provisions. The scheme is implemented through Government beneficiary selection and land purchase rather than an unrestricted cash grant. Registration or submission does not guarantee selection, and the current application window must be confirmed with the local district authorities.",
        "Scheduled Castes Development Department, Government of Telangana; Telangana State Scheduled Castes Cooperative Development Corporation; District SC Corporations and District Collectors",
        "http://lplds.cgg.gov.in/"
      ]
    );

    console.log("SC Land Purchase Scheme update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
