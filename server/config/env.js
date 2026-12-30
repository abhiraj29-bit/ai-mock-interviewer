const dotenv = require("dotenv");

dotenv.config();

const required = ["MONGODB_URI", "JWT_SECRET", "CLIENT_URL", "GEMINI_API_KEY"];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

const isHostedEnvironment = () =>
  process.env.NODE_ENV === "production" ||
  Boolean(
    process.env.RENDER ||
      process.env.RENDER_EXTERNAL_URL ||
      process.env.RAILWAY_ENVIRONMENT ||
      process.env.FLY_APP_NAME ||
      process.env.DYNO
  );

const resolveJudge0Url = () => {
  const isHosted = isHostedEnvironment();
  const explicitUrl = (process.env.JUDGE0_URL || "").replace(/\/+$/, "");

  if (explicitUrl) {
    if (!isHosted || !/127\.0\.0\.1|localhost/i.test(explicitUrl)) {
      return explicitUrl;
    }
  }

  const rapidKey = process.env.JUDGE0_RAPIDAPI_KEY || process.env.JUDGE0_API_KEY || "";
  if (process.env.JUDGE0_API_URL) {
    const apiUrl = process.env.JUDGE0_API_URL.replace(/\/+$/, "");
    if (!/rapidapi\.com/i.test(apiUrl) || rapidKey) {
      return apiUrl;
    }
  }

  return isHosted ? "https://ce.judge0.com" : "http://127.0.0.1:2358";
};

const env = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || "development",
  mongoUri: process.env.MONGODB_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrl: process.env.CLIENT_URL,
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiBaseUrl: process.env.GEMINI_BASE_URL || "https://generativelanguage.googleapis.com/v1beta",
  geminiModel: process.env.GEMINI_MODEL || "gemini-2.5-flash-lite",
  geminiFallbackModels: (process.env.GEMINI_FALLBACK_MODELS || "gemini-2.5-flash-lite,gemini-3.5-flash")
    .split(",")
    .map((model) => model.trim())
    .filter(Boolean),
  judge0Url: resolveJudge0Url(),
  judge0AuthToken: process.env.JUDGE0_AUTH_TOKEN || "",
  judge0RapidApiKey: process.env.JUDGE0_RAPIDAPI_KEY || process.env.JUDGE0_API_KEY || "",
  judge0RapidApiHost: process.env.JUDGE0_RAPIDAPI_HOST || process.env.JUDGE0_API_HOST || "judge0-ce.p.rapidapi.com",
  judge0CpuTimeLimit: Number(process.env.JUDGE0_CPU_TIME_LIMIT) || 2.0,
  judge0WallTimeLimit: Number(process.env.JUDGE0_WALL_TIME_LIMIT) || 5.0,
  judge0MemoryLimitKb: Number(process.env.JUDGE0_MEMORY_LIMIT_KB) || 128000,
  judge0MaxSourceSize: Number(process.env.JUDGE0_MAX_SOURCE_SIZE) || 65536,
};

module.exports = { env };
