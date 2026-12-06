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
       WHERE id = 30
       RETURNING id, name, description, benefits,
                 documents_required, application_process,
                 source_name, source_url, verification_status`,
      [
        "Pradhan Mantri Matru Vandana Yojana (PMMVY) is a Centrally Sponsored maternity benefit scheme implemented by the Ministry of Women and Child Development under Mission Shakti. It provides conditional financial assistance through Direct Benefit Transfer to eligible pregnant and lactating women to partially compensate for wage loss and encourage maternal and child healthcare. Under PMMVY 2.0, benefits are available for the first living child and for the second child if the second child is a girl. Eligible women generally must be aged 18 years and 7 months to 55 years at the time of childbirth and belong to at least one prescribed socially or economically disadvantaged category. Eligibility categories include SC or ST women, women with at least 40 percent disability, BPL or NFSA ration-card holders, PM-JAY beneficiaries, e-Shram cardholders, MGNREGA Job Card holders, women farmers receiving PM-KISAN, women whose net family income is below Rs. 8 lakh annually, and pregnant or lactating Anganwadi Workers, Anganwadi Helpers and ASHA workers, subject to scheme rules.",
        "For the first living child, eligible beneficiaries receive Rs. 5,000 in two instalments: Rs. 3,000 after pregnancy registration and fulfilment of the prescribed antenatal care conditions, and Rs. 2,000 after childbirth registration and completion of the first cycle of child immunisation, generally by 14 weeks. For the second child, if the child is a girl, eligible beneficiaries receive Rs. 6,000 in a single instalment after satisfying the prescribed pregnancy registration, antenatal care, birth registration and immunisation conditions. The benefit is transferred through DBT to the eligible beneficiary's Aadhaar-seeded bank or post-office account. Janani Suraksha Yojana assistance may also be available separately after eligible institutional delivery, subject to its own conditions. PMMVY benefits are conditional and are not automatic payments to every pregnant woman.",
        "Beneficiary's Aadhaar number; Mother and Child Protection (MCP) Card or Reproductive and Child Health (RCH) Card; Aadhaar-seeded bank or post-office account details in the beneficiary's own name for DBT; active mobile number; and at least one accepted eligibility-category document. Eligibility proof may include an SC or ST certificate, disability certificate showing the prescribed disability level, BPL or NFSA ration card, PM-JAY beneficiary proof, e-Shram card, MGNREGA Job Card, PM-KISAN beneficiary proof, income certificate or accepted income declaration showing net family income below Rs. 8 lakh annually, or proof of eligible Anganwadi Worker, Anganwadi Helper or ASHA status. Pregnancy registration, Last Menstrual Period (LMP) and prescribed antenatal check-up records are required for applicable instalments. Childbirth registration and first-cycle immunisation records are required for post-delivery instalments. Husband's Aadhaar is not mandatory under PMMVY 2.0. Additional documents may be requested by the implementing authority according to current guidelines.",
        "Eligible women can apply through the official PMMVY 2.0 portal at https://pmmvy.wcd.gov.in/ or obtain assistance from the nearest Anganwadi Worker or ASHA worker. Register using the beneficiary's Aadhaar and mobile details, provide MCP or RCH card information, bank or post-office account details and one accepted eligibility-category document. Enter pregnancy registration and antenatal care details and submit the application for verification by the designated authorities. For the first living child, the first Rs. 3,000 instalment is linked to pregnancy registration and prescribed antenatal care, including at least two antenatal check-ups preferably within six months from LMP. The remaining Rs. 2,000 requires childbirth registration and completion of the child's first immunisation cycle, generally by 14 weeks. For the second child, if a girl, the Rs. 6,000 single instalment requires pregnancy registration, prescribed antenatal check-ups, childbirth registration and completion of the first immunisation cycle. The beneficiary can track application and payment status through the official portal. An application may also be submitted within 270 days after childbirth, subject to applicable eligibility and scheme conditions. All claims are subject to document verification and approval by the designated authorities.",
        "Ministry of Women and Child Development, Government of India; Mission Shakti; Anganwadi Services",
        "https://pmmvy.wcd.gov.in/"
      ]
    );

    console.log("PMMVY update result:");
    console.dir(result.rows, { depth: null });
  } catch (error) {
    console.error("Update failed:", error.message);
  } finally {
    await pool.end();
  }
}

main();
