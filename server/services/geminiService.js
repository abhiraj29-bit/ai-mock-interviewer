const axios = require("axios");
const { env } = require("../config/env");
const AppError = require("../utils/AppError");
const { parseJSONResponse } = require("../utils/responseParser");

const geminiClient = axios.create({
  baseURL: env.geminiBaseUrl,
  timeout: 120000,
  headers: {
    "Content-Type": "application/json",
    "x-goog-api-key": env.geminiApiKey,
  },
});

const extractTextResponse = (data) => {
  const text = data?.candidates?.[0]?.content?.parts
    ?.map((part) => part.text || "")
    .join("")
    .trim();

  if (!text) {
    throw new AppError("Gemini returned an empty response.", 502);
  }

  return text;
};

const generateStructuredResponse = async (prompt) => {
  try {
    const { data } = await geminiClient.post(
      `/models/${env.geminiModel}:generateContent`,
      {
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
      }
    );

    return parseJSONResponse(extractTextResponse(data));
  } catch (error) {
    if (error.response) {
      throw new AppError(
        `Gemini API error: ${error.response.data?.error?.message || "Unknown response error"}`,
        502
      );
    }

    throw new AppError(
      "Unable to connect to the Gemini API. Verify your GEMINI_API_KEY and network access.",
      502
    );
  }
};

module.exports = { generateStructuredResponse };
