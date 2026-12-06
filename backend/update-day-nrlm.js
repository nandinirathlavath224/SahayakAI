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
       WHERE id = 31
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Deendayal Antyodaya Yojana - National Rural Livelihoods Mission (DAY-NRLM) is a Central Government rural poverty-reduction programme implemented by the Ministry of Rural Development through State Rural Livelihood Missions. It focuses on mobilising poor rural households, particularly women, into sustainable community institutions such as Self-Help Groups (SHGs), Village Organisations and higher-level federations. Regular savings, internal lending, financial inclusion, access to institutional credit, skill development, livelihood diversification, enterprise support and market linkages are important parts of the programme. Women SHGs generally consist of 10 to 20 members. Special SHGs in difficult areas, remote tribal areas or groups involving persons with disabilities may have a minimum of five members. Certain special-category SHGs may include both men and women. DAY-NRLM is implemented through state-specific rural livelihood institutions and eligibility and support are subject to programme guidelines.",
        "Eligible SHGs may receive Revolving Fund support ranging from Rs. 20,000 to Rs. 30,000 per SHG under the RBI Master Circular dated 1 April 2025, subject to the prescribed eligibility conditions. Community Investment Support Fund is routed through village-level or cluster-level federations and may be used to provide loans to SHGs or support collective socio-economic activities. Eligible SHGs can access bank loans through term loans or cash credit facilities based on their Micro Credit Plans, financial performance and bank assessment. Interest subvention is available to eligible women SHGs under applicable guidelines. Banks may consider individual enterprise loans for eligible members of mature and well-performing SHGs. The programme also supports institution building, financial literacy, livelihood training, enterprise development and market linkages. Capital subsidy is not provided under DAY-NRLM. Revolving Fund and other assistance are not automatic entitlements; approval depends on eligibility, group performance, programme implementation and applicable guidelines.",
        "SHG member list and membership register; group formation resolution and meeting minutes; SHG savings bank account details and passbook; identity and address KYC documents of authorised office bearers as required by the bank; PAN or Form 60 where applicable under bank KYC requirements; SHG books of accounts showing regular meetings, savings, internal lending and repayments; records demonstrating compliance with the Panchasutras; SHG grading or eligibility assessment records where required; Micro Credit Plan and proposed livelihood activity details when seeking bank credit; SHG resolution authorising the loan application; completed bank loan application form when applying for credit; inter-se agreement and bank loan documents where required; and federation registration or authorisation documents where applicable. Exact documentation depends on the assistance requested, bank KYC requirements and State Rural Livelihood Mission procedures. Individual members may need their own KYC documents for applicable services.",
        "Rural women can approach the local Village Organisation, Mandal Samakhya, State Rural Livelihood Mission or designated DAY-NRLM field functionary to enquire about joining an existing SHG or forming a new eligible group. SHG members organise regular meetings, make regular savings, undertake internal lending, maintain timely repayments and keep proper books of accounts according to the five Panchasutras. After the prescribed period of active functioning and satisfactory group assessment, an eligible SHG that has not previously received Revolving Fund support may be considered for assistance through the implementing federation and authorities. Community Investment Support Fund is channelled through eligible village or cluster federations. SHGs that have been active for at least six months and meet the applicable grading and Panchasutra requirements may approach a participating bank for term loans or cash credit using the group's Micro Credit Plan and prescribed loan application. The bank independently assesses the group and sanctions credit according to RBI guidelines and its lending process. State Rural Livelihood Mission staff, federations and Bank Sakhis may assist with group development, financial literacy and bank linkage. In Telangana, rural women can contact the Society for Elimination of Rural Poverty (SERP), the local Village Organisation or Mandal Samakhya for guidance. Assistance is subject to group eligibility, verification, programme availability and bank approval; there is no universal individual cash-benefit application under DAY-NRLM.",
        "Ministry of Rural Development, Government of India; Deendayal Antyodaya Yojana - National Rural Livelihoods Mission; Reserve Bank of India; Society for Elimination of Rural Poverty, Government of Telangana",
        "https://aajeevika.gov.in/"
      ]
    );

    console.log("DAY-NRLM update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
