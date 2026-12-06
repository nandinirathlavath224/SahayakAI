const MODEL_NAME = process.env.GEMINI_MODEL || "gemini-3.8-flash";

const FALLBACK_MODEL =
  process.env.GEMINI_FALLBACK_MODEL || "gemini-3.5-flash-lite";

let aiClient = null;

// Initialize Gemini client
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

// Delay helper
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Identify quota errors (429)
function isQuotaError(error) {
  const message = String(error?.message || error).toLowerCase();

  return (
    error?.status === 429 ||
    error?.code === 429 ||
    error?.response?.status === 429 ||
    message.includes("429") ||
    message.includes("resource_exhausted") ||
    message.includes("quota exceeded")
  );
}

// Identify temporary availability errors (503)
function isTemporaryError(error) {
  const message = String(error?.message || error).toLowerCase();

  return (
    error?.status === 503 ||
    error?.code === 503 ||
    error?.response?.status === 503 ||
    message.includes("503") ||
    message.includes("unavailable") ||
    message.includes("high demand") ||
    message.includes("overloaded")
  );
}

// Generate response with retry attempts
async function generateWithRetry(ai, model, prompt) {
  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      console.log(`Trying Gemini model: ${model}`);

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

      console.log(`Gemini model ${model} succeeded.`);

      return response.text;

    } catch (error) {

      // Do not retry quota errors. Switch to fallback instead.
      if (isQuotaError(error)) {
        console.warn(
          `Gemini model ${model} quota exceeded.`
        );
        throw error;
      }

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

// Main AI response function
async function generateAIResponse(prompt) {
  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    throw new Error("A valid prompt is required.");
  }

  const ai = await getGeminiClient();

  // Try primary model first
  try {
    return await generateWithRetry(
      ai,
      MODEL_NAME,
      prompt
    );

  } catch (primaryError) {
    console.error(
      `Primary Gemini model ${MODEL_NAME} failed:`,
      primaryError.message
    );

    // Switch to fallback for quota or temporary availability errors
    if (
      !isQuotaError(primaryError) &&
      !isTemporaryError(primaryError)
    ) {
      throw primaryError;
    }
  }

  // Try fallback model
  if (MODEL_NAME === FALLBACK_MODEL) {
    throw new Error(
      "Primary and fallback Gemini models are configured identically."
    );
  }

  console.warn(
    `Primary model unavailable or quota exceeded. Trying fallback model: ${FALLBACK_MODEL}`
  );

  try {
    const fallbackResponse = await generateWithRetry(
      ai,
      FALLBACK_MODEL,
      prompt
    );

    console.log(
      `Fallback model ${FALLBACK_MODEL} succeeded.`
    );

    return fallbackResponse;

  } catch (fallbackError) {
    console.error(
      `Gemini fallback model ${FALLBACK_MODEL} failed:`,
      fallbackError.message
    );

    throw fallbackError;
  }
}

module.exports = {
  generateAIResponse
};