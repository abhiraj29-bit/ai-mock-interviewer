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

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getModelsToTry = () => [
  ...new Set([env.geminiModel, ...env.geminiFallbackModels].filter(Boolean)),
];

const isRetryableGeminiError = (error) => {
  const status = error.response?.status;
  const message = error.response?.data?.error?.message || error.message || "";

  return (
    [429, 500, 502, 503, 504].includes(status) ||
    /overloaded|high demand|temporarily unavailable|rate limit|quota/i.test(message)
  );
};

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

const callGemini = async (model, prompt) => {
  const { data } = await geminiClient.post(
    `/models/${model}:generateContent`,
    {
      contents: [
        {
          parts: [{ text: prompt }],
        },
      ],
    }
  );

  return parseJSONResponse(extractTextResponse(data));
};

const generateStructuredResponse = async (prompt) => {
  const modelsToTry = getModelsToTry();
  let lastError;

  for (const model of modelsToTry) {
    for (let attempt = 1; attempt <= 3; attempt += 1) {
      try {
        return await callGemini(model, prompt);
      } catch (error) {
        lastError = error;

        if (!isRetryableGeminiError(error) || attempt === 3) {
          break;
        }

        await sleep(attempt * 1500);
      }
    }
  }

  if (lastError?.response) {
    throw new AppError(
      `Gemini API error: ${lastError.response.data?.error?.message || "The AI service is temporarily unavailable. Please try again."}`,
      502
    );
  }

  throw new AppError(
    "Unable to connect to the Gemini API. Verify your GEMINI_API_KEY and network access.",
    502
  );
};

module.exports = { generateStructuredResponse };
