const { generateAIResponse } = require("../services/geminiService");
const pool = require("../config/db");

const chatAssistant = async (req, res) => {
  try {
    const {
  message,
  history = [],
  language = "English"
} = req.body;
// Validate selected language
const supportedLanguages = ["English", "Telugu", "Hindi"];

const selectedLanguage = supportedLanguages.includes(language)
  ? language
  : "English";

    // Validate user message
    if (
      !message ||
      typeof message !== "string" ||
      !message.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message."
      });
    }

    if (message.length > 2000) {
      return res.status(400).json({
        success: false,
        message: "Message must not exceed 2000 characters."
      });
    }

    // Validate conversation history
    if (!Array.isArray(history)) {
      return res.status(400).json({
        success: false,
        message: "Invalid conversation history."
      });
    }

    const safeHistory = history
      .filter(
        (item) =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
      )
      .slice(-10)
      .map((item) => ({
        role: item.role,
        content: item.content.slice(0, 2000)
      }));

    // Retrieve active schemes
    const schemeResult = await pool.query(
      `SELECT
        id,
        name,
        category,
        description,
        government_level,
        state_scope,
        benefits,
        documents_required,
        application_process,
        source_name,
        source_url,
        verification_status
       FROM schemes
       WHERE is_active = TRUE
       ORDER BY id`
    );

    const schemes = schemeResult.rows;

    // Retrieve eligibility criteria
    let eligibility = [];

    if (schemes.length > 0) {
      const schemeIds = schemes.map((scheme) => scheme.id);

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

      eligibility = eligibilityResult.rows;
    }

    // Prepare conversation for Gemini
    const conversation = safeHistory
      .map((item) => {
        const speaker =
          item.role === "user" ? "User" : "Assistant";

        return `${speaker}: ${item.content}`;
      })
      .join("\n");

    const prompt = `
You are Sahayak AI, a helpful government schemes assistant.

YOUR RESPONSIBILITY:
Help citizens understand government schemes,
eligibility, benefits, documents and application procedures.

AVAILABLE SCHEMES:
${JSON.stringify(schemes, null, 2)}

ELIGIBILITY INFORMATION:
${JSON.stringify(eligibility, null, 2)}

PREVIOUS CONVERSATION:
${conversation || "No previous conversation."}

CURRENT USER MESSAGE:
${message}

IMPORTANT RULES:

1. Use the provided database as your source for scheme-specific information.
2. Never invent scheme names, benefits, eligibility conditions,
   income limits, deadlines or documents.
3. Clearly distinguish verified and unverified scheme records.
4. Never describe an unverified record as officially verified.
5. If information is missing, explain that honestly.
6. Do not guarantee eligibility or government approval.
7. Mention official source links when available.
8. Explain whether an individual application is required
   only when the available information supports that answer.
9. If the user asks an unrelated question, politely guide
   the conversation back to government schemes.
10. Respond strictly in the selected language: ${selectedLanguage}.

11. If the selected language is Telugu, write naturally in Telugu script.
    If Hindi is selected, write naturally in Devanagari script.
    If English is selected, respond in English.

12. Do not switch languages unless the user explicitly requests it.
13. Use simple language that ordinary citizens can understand.
14. Remember the previous messages included above
    when answering follow-up questions.

RESPONSE STYLE:
- Friendly and professional.
- Clear headings and bullet points where useful.
- Avoid unnecessary introductions.
- Keep answers concise and practical.
- Do not invent missing information.

Now answer the user's current message.
`;

    const reply = await generateAIResponse(prompt);

    res.status(200).json({
      success: true,
      message: "AI response generated successfully.",
      reply
    });

  } catch (error) {
    console.error("AI Chat Error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to process your question right now."
    });
  }
};

module.exports = {
  chatAssistant
};