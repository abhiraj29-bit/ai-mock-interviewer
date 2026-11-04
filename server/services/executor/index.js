const AppError = require("../../utils/AppError");
const { env } = require("../../config/env");
const { executeBatch, LANGUAGE_ID_MAP } = require("./judge0Service");
const { compareOutput } = require("./outputComparator");
const {
  VERDICTS,
  mapJudge0StatusToVerdict,
  computeOverallVerdict,
} = require("./verdictMapper");
const { wrapWithDriver } = require("./codeWrapper");

const SUPPORTED_LANGUAGES = Object.keys(LANGUAGE_ID_MAP);

/**
 * Validates submission source code and language according to security policies.
 */
const validateCodeSubmission = ({ sourceCode, language }) => {
  if (!sourceCode || typeof sourceCode !== "string" || !sourceCode.trim()) {
    throw new AppError("Source code cannot be empty.", 400);
  }

  if (Buffer.byteLength(sourceCode, "utf8") > env.judge0MaxSourceSize) {
    throw new AppError(
      `Source code exceeds the maximum allowed limit of ${Math.round(env.judge0MaxSourceSize / 1024)}KB.`,
      400
    );
  }

  if (!SUPPORTED_LANGUAGES.includes(language)) {
    throw new AppError(
      `Unsupported programming language '${language}'. Supported languages: ${SUPPORTED_LANGUAGES.join(", ")}`,
      400
    );
  }
};

/**
 * Executes source code against a set of test cases and produces domain verdicts and outputs.
 *
 * @param {object} params
 * @param {string} params.sourceCode
 * @param {string} params.language - cpp | java | python | javascript
 * @param {Array<{ input: string, expectedOutput: string, explanation?: string }>} params.testCases
 * @param {string} [params.checkerType="trimmed"]
 * @param {number} [params.timeLimitMs]
 * @param {number} [params.memoryLimitKb]
 * @returns {Promise<object>} Judging result
 */
const judgeSubmission = async ({
  sourceCode,
  language,
  testCases = [],
  checkerType = "trimmed",
  timeLimitMs,
  memoryLimitKb,
}) => {
  validateCodeSubmission({ sourceCode, language });

  if (!testCases || testCases.length === 0) {
    throw new AppError("At least one testcase is required for judging.", 400);
  }

  const limits = {
    cpuTimeLimit: timeLimitMs ? timeLimitMs / 1000 : env.judge0CpuTimeLimit,
    wallTimeLimit: timeLimitMs ? (timeLimitMs / 1000) * 2 : env.judge0WallTimeLimit,
    memoryLimitKb: memoryLimitKb || env.judge0MemoryLimitKb,
  };

  const rawResults = await executeBatch(sourceCode, language, testCases, limits);

  let compileOutput = "";
  let maxRuntimeSeconds = 0;
  let maxMemoryKb = 0;
  let firstFailingIndex = null;
  const individualVerdicts = [];

  const perTestResults = rawResults.map((result, index) => {
    const testCase = testCases[index] || {};
    const executionTimeSec = typeof result.time === "number" ? result.time : 0;
    const memoryUsed = typeof result.memory === "number" ? result.memory : 0;

    if (executionTimeSec > maxRuntimeSeconds) maxRuntimeSeconds = executionTimeSec;
    if (memoryUsed > maxMemoryKb) maxMemoryKb = memoryUsed;

    if (result.compile_output && !compileOutput) {
      compileOutput = result.compile_output;
    }

    let verdict = mapJudge0StatusToVerdict(result, limits.memoryLimitKb);

    // If Judge0 reported Accepted (code ran cleanly to exit 0), verify actual output matches expected
    if (verdict === VERDICTS.ACCEPTED && typeof testCase.expectedOutput === "string") {
      const comparison = compareOutput(result.stdout, testCase.expectedOutput, checkerType);
      if (!comparison.passed) {
        verdict = VERDICTS.WRONG_ANSWER;
      }
    }

    const passed = verdict === VERDICTS.ACCEPTED;
    individualVerdicts.push(verdict);

    if (!passed && firstFailingIndex === null) {
      firstFailingIndex = index;
    }

    return {
      testIndex: index,
      passed,
      verdict,
      runtimeMs: Math.round(executionTimeSec * 1000),
      memoryKb: memoryUsed,
      actualOutput: result.stdout,
      stderr: result.stderr,
      compileOutput: result.compile_output,
    };
  });

  const overallVerdict = computeOverallVerdict(individualVerdicts);
  const passedCount = perTestResults.filter((r) => r.passed).length;

  return {
    verdict: overallVerdict,
    passedCount,
    totalCount: testCases.length,
    runtimeMs: Math.round(maxRuntimeSeconds * 1000),
    memoryKb: maxMemoryKb,
    compileOutput,
    failedTestIndex: firstFailingIndex,
    perTestResults,
  };
};

module.exports = {
  SUPPORTED_LANGUAGES,
  validateCodeSubmission,
  judgeSubmission,
  executeBatch,
  wrapWithDriver,
};
