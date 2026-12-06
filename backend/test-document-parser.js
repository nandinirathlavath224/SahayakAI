const { parseDocuments } = require("./controllers/applicationController");

const tests = [
  {
    name: "Post-Matric Scholarship",
    text: "Aadhaar details, caste certificate where applicable, income certificate, previous academic records, bonafide certificate and bank account details. Additional documents may be required by the relevant department."
  },
  {
    name: "Gruha Jyothi",
    text: "Aadhaar card or Aadhaar enrolment identification slip (mandatory for identity verification); Valid Food Security Card or White Ration Card (mandatory); Latest domestic electricity bill showing the service connection number (required for connection identification); Praja Palana application acknowledgement or beneficiary registration details (for application verification); Alternative government-issued photo identity proof (conditional: accepted with Aadhaar enrolment slip until Aadhaar is assigned, as permitted by the government notification); Mobile number (for application communication and verification, where required)"
  },
  {
    name: "Aarogya Lakshmi",
    text: "No universal beneficiary document-upload checklist is prescribed in the official Telangana Arogya Lakshmi programme guidelines"
  },
  {
    name: "PM POSHAN",
    text: "No separate beneficiary application or document checklist is prescribed for PM POSHAN"
  },
  {
    name: "PMGSY",
    text: "No individual beneficiary application or personal document checklist is prescribed for PMGSY"
  }
];

for (const test of tests) {
  console.log("\n========== " + test.name + " ==========");

  const documents = parseDocuments(test.text);

  documents.forEach((document, index) => {
    console.log((index + 1) + ". " + document);
  });

  console.log("Total documents:", documents.length);
}
