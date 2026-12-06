const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const FALLBACK_MODEL =
  process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite";

let aiClient = null;

async function getGeminiClient() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Gemini API key is missing.");
  }

  if (!aiClient) {
    const { GoogleGenAI } = await import("@google/genai");

    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: "v1beta"
    });
  }

  return aiClient;
}

function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function isTemporaryError(error) {
  const message = String(
    error?.message || error
  ).toLowerCase();

  return (
    error?.status === 503 ||
    error?.code === 503 ||
    message.includes("503") ||
    message.includes("unavailable") ||
    message.includes("high demand") ||
    message.includes("overloaded")
  );
}

async function generateWithRetry(ai, model, prompt) {
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
          temperature: 0.4,
          maxOutputTokens: 1000
        }
      });

      if (!response.text) {
        throw new Error("Gemini returned an empty response.");
      }

      return response.text;

    } catch (error) {
      if (!isTemporaryError(error) || attempt === maxRetries) {
        throw error;
      }

      const delay = 1000 * Math.pow(2, attempt);

      console.warn(
        `Gemini ${model} temporarily unavailable. Retry ${attempt + 1}/${maxRetries} in ${delay}ms.`
      );

      await sleep(delay);
    }
  }
}

async function generateAIResponse(prompt) {
  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("A valid prompt is required.");
  }

  const ai = await getGeminiClient();

  try {
    return await generateWithRetry(ai, MODEL_NAME, prompt);

  } catch (error) {
    if (!isTemporaryError(error)) {
      throw error;
    }

    console.warn(
      `Primary Gemini model ${MODEL_NAME} unavailable. Trying fallback model ${FALLBACK_MODEL}.`
    );

    return await generateWithRetry(
      ai,
      FALLBACK_MODEL,
      prompt
    );
  }
}

module.exports = {
  generateAIResponse
};