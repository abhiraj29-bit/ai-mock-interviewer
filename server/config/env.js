const dotenv = require("dotenv");

dotenv.config();

const required = ["MONGODB_URI", "JWT_SECRET", "CLIENT_URL", "GEMINI_API_KEY"];

required.forEach((key) => {
  if (!process.env[key]) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
});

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
  judge0Url: (process.env.JUDGE0_URL || "http://127.0.0.1:2358").replace(/\/+$/, ""),
  judge0AuthToken: process.env.JUDGE0_AUTH_TOKEN || "",
  judge0CpuTimeLimit: Number(process.env.JUDGE0_CPU_TIME_LIMIT) || 2.0,
  judge0WallTimeLimit: Number(process.env.JUDGE0_WALL_TIME_LIMIT) || 5.0,
  judge0MemoryLimitKb: Number(process.env.JUDGE0_MEMORY_LIMIT_KB) || 128000,
  judge0MaxSourceSize: Number(process.env.JUDGE0_MAX_SOURCE_SIZE) || 65536,
};

module.exports = { env };
