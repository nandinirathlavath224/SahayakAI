const { generateAIResponse } = require("../services/geminiService");
const pool = require("../config/db");

// Test Gemini connection
const testGemini = async (req, res) => {
  try {
    const prompt = `
      You are Sahayak AI, an intelligent government schemes assistant.

      Introduce yourself in 3 short sentences.
      Explain how you help people discover government schemes.
    `;

    const answer = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      message: "Gemini AI connected successfully!",
      project: "Sahayak AI",
      aiResponse: answer
    });

  } catch (error) {
    console.error("Gemini AI Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Gemini AI connection failed."
    });
  }
};


// AI Scheme Finder
const findSchemes = async (req, res) => {
  try {
    const { question, profile } = req.body;

    // Validate user input
    if (
      (!question || typeof question !== "string" || !question.trim()) &&
      (!profile || typeof profile !== "object" ||
        Array.isArray(profile) || Object.keys(profile).length === 0)
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide your requirements or profile details."
      });
    }

    // Retrieve active schemes
    const schemeResult = await pool.query(
      `SELECT
        id,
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
        last_verified_at
       FROM schemes
       WHERE is_active = TRUE
       ORDER BY id`
    );

    if (schemeResult.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "No schemes are currently available in our database."
      });
    }

    const schemeIds = schemeResult.rows.map(
      (scheme) => scheme.id
    );

    // Retrieve eligibility criteria
    const eligibilityResult = await pool.query(
      `SELECT
        scheme_id,
        criterion_name,
        operator,
        criterion_value,
        description,
        source_reference
       FROM scheme_eligibility
       WHERE scheme_id = ANY($1::bigint[])
       ORDER BY id`,
      [schemeIds]
    );

    // Attach eligibility information to each scheme
    const schemes = schemeResult.rows.map((scheme) => ({
      ...scheme,
      eligibility: eligibilityResult.rows.filter(
        (item) => String(item.scheme_id) === String(scheme.id)
      )
    }));

    // Prepare information for Gemini
    const prompt = `
You are Sahayak AI, an AI assistant that helps people discover
government welfare schemes.

USER REQUIREMENTS:
${JSON.stringify({
  question: question || "",
  profile: profile || {}
}, null, 2)}

AVAILABLE SCHEMES FROM OUR DATABASE:
${JSON.stringify(schemes, null, 2)}

IMPORTANT RULES:

1. Recommend schemes only from the database information provided.
2. Never invent schemes, eligibility conditions, income limits,
   benefits, deadlines or required documents.
3. Explain why a scheme may be relevant to the user.
4. Clearly distinguish potential eligibility from confirmed eligibility.
5. If information is missing, tell the user what needs to be checked.
6. Do not guarantee approval or government benefits.
7. Mention the official source URL for every recommended scheme.
8. If no suitable scheme is found, explain that honestly.
9. Use simple, friendly language.
10. If the user writes in Telugu or Hindi, respond in that language.

RESPONSE FORMAT:

Keep the answer concise, professional and attractive.
Maximum 250 words.

### 🎯 Recommended Scheme
**Scheme Name**
Briefly explain the scheme and why it may match the user.

### ✅ Eligibility to Check
- Mention the important eligibility conditions.
- Highlight anything requiring official verification.

### 📄 Required Documents
- List the required documents in compact bullet points.

### 🚀 How to Apply
Explain the application process in 2-3 simple steps.

### 🔗 Official Website
Provide the official source as a clickable Markdown link.

### ⚠️ Important
Final eligibility and approval are decided by the relevant government department.

ADDITIONAL RULES:
1. Avoid lengthy introductions and conclusions.
2. Do not repeat the user's profile details.
3. Avoid unnecessary blank lines and horizontal separators.
4. Do not repeat the same information.
5. Use simple, clear language.
6. Never invent schemes, benefits, documents or eligibility conditions.
7. Use only information available in the database.
8. Respond in the user's language.
9. If no suitable scheme exists, say so honestly.

Only use the available database information.
`;

const aiResponse = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      message: "Scheme recommendations generated successfully.",
      totalSchemesConsidered: schemes.length,
      recommendations: aiResponse
    });

  } catch (error) {
    console.error("Scheme Finder Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to generate scheme recommendations right now."
    });
  }
};


module.exports = {
  testGemini,
  findSchemes
};