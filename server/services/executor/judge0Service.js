const axios = require("axios");
const { env } = require("../../config/env");
const AppError = require("../../utils/AppError");

// Default Judge0 language IDs (standard CE IDs)
const LANGUAGE_ID_MAP = {
  cpp: Number(process.env.JUDGE0_CPP_ID) || 54, // C++ (GCC 9.2.0)
  java: Number(process.env.JUDGE0_JAVA_ID) || 62, // Java (OpenJDK 13.0.1)
  python: Number(process.env.JUDGE0_PYTHON_ID) || 71, // Python (3.8.1)
  javascript: Number(process.env.JUDGE0_JS_ID) || 63, // JavaScript (Node.js 12.14.0)
};

const encodeBase64 = (str) => {
  if (typeof str !== "string") return "";
  return Buffer.from(str, "utf8").toString("base64");
};

const decodeBase64 = (str) => {
  if (!str) return "";
  try {
    return Buffer.from(str, "base64").toString("utf8");
  } catch {
    return str;
  }
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const createJudge0Client = () => {
  const headers = { "Content-Type": "application/json" };
  if (env.judge0AuthToken) {
    headers["X-Auth-Token"] = env.judge0AuthToken;
  }
  if (env.judge0RapidApiKey && /rapidapi\.com/i.test(env.judge0Url)) {
    headers["X-RapidAPI-Key"] = env.judge0RapidApiKey;
    headers["X-RapidAPI-Host"] = env.judge0RapidApiHost || "judge0-ce.p.rapidapi.com";
  }

  return axios.create({
    baseURL: env.judge0Url,
    timeout: 30000,
    headers,
  });
};

/**
 * Submits a batch of test cases to Judge0, polls until completion, and returns decoded results.
 *
 * @param {string} sourceCode - Raw user code
 * @param {string} language - cpp | java | python | javascript
 * @param {Array<{ input: string, expectedOutput?: string }>} testCases
 * @param {object} [limits] - { cpuTimeLimit, wallTimeLimit, memoryLimitKb }
 * @returns {Promise<Array<object>>} Array of Judge0 submission results
 */
const executeBatch = async (sourceCode, language, testCases = [], limits = {}) => {
  const languageId = LANGUAGE_ID_MAP[language];
  if (!languageId) {
    throw new AppError(`Unsupported execution language: ${language}`, 400);
  }

  if (!Array.isArray(testCases) || testCases.length === 0) {
    throw new AppError("At least one test case is required for execution.", 400);
  }

  const client = createJudge0Client();

  const cpuTimeLimit = limits.cpuTimeLimit || env.judge0CpuTimeLimit;
  const wallTimeLimit = limits.wallTimeLimit || env.judge0WallTimeLimit;
  const memoryLimit = limits.memoryLimitKb || env.judge0MemoryLimitKb;

  const encodedSource = encodeBase64(sourceCode);

  const submissions = testCases.map((tc) => ({
    source_code: encodedSource,
    language_id: languageId,
    stdin: encodeBase64(tc.input || ""),
    expected_output: tc.expectedOutput ? encodeBase64(tc.expectedOutput) : undefined,
    cpu_time_limit: cpuTimeLimit,
    wall_time_limit: wallTimeLimit,
    memory_limit: memoryLimit,
  }));

  let tokens = [];

  try {
    const postResponse = await client.post("/submissions/batch?base64_encoded=true", {
      submissions,
    });

    tokens = (postResponse.data || []).map((item) => item.token).filter(Boolean);

    if (tokens.length !== testCases.length) {
      throw new AppError("Judge0 did not return tokens for all submitted test cases.", 502);
    }
  } catch (error) {
    if (error.isOperational) throw error;
    if (error.code === "ECONNREFUSED" || error.code === "ENOTFOUND") {
      const isLocal = /127\.0\.0\.1|localhost/i.test(env.judge0Url);
      throw new AppError(
        isLocal
          ? "Execution engine (Judge0) is not reachable. Ensure the Judge0 Docker container is running."
          : `Execution engine (Judge0) is currently unreachable at ${env.judge0Url}.`,
        503
      );
    }
    throw new AppError(
      `Judge0 batch submission error: ${error.response?.data?.message || error.message}`,
      502
    );
  }

  // Poll for completion
  const pollIntervalMs = 500;
  const maxPollAttempts = 45; // ~22.5 seconds max
  const tokenListStr = tokens.join(",");

  for (let attempt = 1; attempt <= maxPollAttempts; attempt += 1) {
    await sleep(pollIntervalMs);

    try {
      const getResponse = await client.get(
        `/submissions/batch?tokens=${encodeURIComponent(tokenListStr)}&base64_encoded=true&fields=token,status_id,status,stdout,stderr,compile_output,time,memory`
      );

      const list = getResponse.data?.submissions || [];
      const allDone = list.length === tokens.length && list.every((item) => item && item.status_id > 2);

      if (allDone) {
        // Map back to original order of tokens and decode base64 fields
        const tokenMap = new Map(list.map((item) => [item.token, item]));

        return tokens.map((token) => {
          const item = tokenMap.get(token) || { status_id: 13, status: { description: "Internal Error" } };
          return {
            token: item.token,
            status_id: item.status_id,
            status: item.status,
            stdout: decodeBase64(item.stdout),
            stderr: decodeBase64(item.stderr),
            compile_output: decodeBase64(item.compile_output),
            time: typeof item.time === "number" ? item.time : parseFloat(item.time) || 0,
            memory: typeof item.memory === "number" ? item.memory : parseInt(item.memory, 10) || 0,
          };
        });
      }
    } catch (error) {
      if (attempt === maxPollAttempts) {
        throw new AppError("Polling Judge0 execution results timed out or failed.", 504);
      }
    }
  }

  throw new AppError("Execution job timed out waiting for Judge0 worker results.", 504);
};

module.exports = {
  LANGUAGE_ID_MAP,
  encodeBase64,
  decodeBase64,
  executeBatch,
};
