const Problem = require("../models/Problem");
const Submission = require("../models/Submission");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const { judgeSubmission, executeBatch, wrapWithDriver } = require("../services/executor");
const { compareOutput } = require("../services/executor/outputComparator");
const { mapJudge0StatusToVerdict, VERDICTS } = require("../services/executor/verdictMapper");

/**
 * GET /api/problems
 * Returns all problems with public metadata.
 */
const getProblems = catchAsync(async (req, res) => {
  const problems = await Problem.find()
    .select("title slug difficulty tags timeLimitMs memoryLimitKb createdAt")
    .sort({ difficulty: 1, title: 1 });

  res.status(200).json({
    success: true,
    count: problems.length,
    problems,
  });
});

/**
 * GET /api/problems/:slug
 * Returns a problem by slug with sample test cases only.
 */
const getProblemBySlug = catchAsync(async (req, res) => {
  const { slug } = req.params;
  const problem = await Problem.findOne({ slug });

  if (!problem) {
    throw new AppError(`Problem not found with slug: ${slug}`, 404);
  }

  // Ensure hidden test cases and driver codes are never present in the response
  const sanitized = problem.toObject();
  delete sanitized.hiddenTestCases;
  delete sanitized.driverCode;

  res.status(200).json({
    success: true,
    problem: sanitized,
  });
});

/**
 * POST /api/problems/:slug/run
 * Runs code against sample cases and optional custom input.
 */
const runCode = catchAsync(async (req, res) => {
  const { slug } = req.params;
  const { language, sourceCode, customInput } = req.body;

  const problem = await Problem.findOne({ slug }).select("+driverCode");
  if (!problem) {
    throw new AppError(`Problem not found with slug: ${slug}`, 404);
  }

  const testCasesToRun = problem.sampleTestCases.map((stc, idx) => ({
    input: stc.input,
    expectedOutput: stc.expectedOutput,
    explanation: stc.explanation,
    isCustom: false,
    label: `Sample ${idx + 1}`,
  }));

  const hasCustomInput = typeof customInput === "string" && customInput.trim().length > 0;
  if (hasCustomInput) {
    testCasesToRun.push({
      input: customInput,
      expectedOutput: "",
      explanation: "User custom input",
      isCustom: true,
      label: "Custom Input",
    });
  }

  const limits = {
    cpuTimeLimit: problem.timeLimitMs ? problem.timeLimitMs / 1000 : undefined,
    wallTimeLimit: problem.timeLimitMs ? (problem.timeLimitMs / 1000) * 2 : undefined,
    memoryLimitKb: problem.memoryLimitKb,
  };

  const executableCode = wrapWithDriver(sourceCode, language, problem.driverCode?.[language]);
  const rawResults = await executeBatch(executableCode, language, testCasesToRun, limits);

  let compileOutput = "";
  const results = rawResults.map((raw, idx) => {
    const tc = testCasesToRun[idx];
    if (raw.compile_output && !compileOutput) {
      compileOutput = raw.compile_output;
    }

    let verdict = mapJudge0StatusToVerdict(raw, problem.memoryLimitKb);
    let passed = verdict === VERDICTS.ACCEPTED;

    // For sample cases, compare output
    if (!tc.isCustom && verdict === VERDICTS.ACCEPTED) {
      const cmp = compareOutput(raw.stdout, tc.expectedOutput, problem.checkerType);
      passed = cmp.passed;
      if (!passed) {
        verdict = VERDICTS.WRONG_ANSWER;
      }
    }

    return {
      testIndex: idx,
      isCustom: tc.isCustom,
      label: tc.label,
      input: tc.input,
      expectedOutput: tc.expectedOutput,
      actualOutput: raw.stdout || "",
      stderr: raw.stderr || "",
      runtimeMs: Math.round((raw.time || 0) * 1000),
      memoryKb: raw.memory || 0,
      verdict,
      passed,
    };
  });

  const allPassed = results.filter((r) => !r.isCustom).every((r) => r.passed);
  const overallVerdict = compileOutput
    ? VERDICTS.COMPILATION_ERROR
    : allPassed
    ? VERDICTS.ACCEPTED
    : VERDICTS.WRONG_ANSWER;

  res.status(200).json({
    success: true,
    verdict: overallVerdict,
    compileOutput,
    results,
  });
});

/**
 * POST /api/problems/:slug/submit
 * Runs code against all test cases (sample + hidden) and stores a Submission record.
 */
const submitCode = catchAsync(async (req, res) => {
  const { slug } = req.params;
  const { language, sourceCode, interviewSessionId } = req.body;

  // Explicitly select hiddenTestCases and driverCode for evaluation
  const problem = await Problem.findOne({ slug }).select("+hiddenTestCases +driverCode");
  if (!problem) {
    throw new AppError(`Problem not found with slug: ${slug}`, 404);
  }

  const sampleCount = problem.sampleTestCases.length;
  const allTestCases = [
    ...problem.sampleTestCases.map((tc) => ({
      input: tc.input,
      expectedOutput: tc.expectedOutput,
    })),
    ...problem.hiddenTestCases.map((tc) => ({
      input: tc.input,
      expectedOutput: tc.expectedOutput,
    })),
  ];

  const executableCode = wrapWithDriver(sourceCode, language, problem.driverCode?.[language]);

  const judging = await judgeSubmission({
    sourceCode: executableCode,
    language,
    testCases: allTestCases,
    checkerType: problem.checkerType,
    timeLimitMs: problem.timeLimitMs,
    memoryLimitKb: problem.memoryLimitKb,
  });

  // Prepare database representation for perTestResults:
  // Hidden test cases store ONLY pass/fail, runtime, memory, status — NEVER input, expectedOutput or actualOutput!
  const sanitizedDbPerTestResults = judging.perTestResults.map((r, idx) => {
    const isSample = idx < sampleCount;
    if (isSample) {
      const sampleCase = problem.sampleTestCases[idx];
      return {
        testIndex: idx,
        isSample: true,
        passed: r.passed,
        runtimeMs: r.runtimeMs,
        memoryKb: r.memoryKb,
        status: r.verdict,
        input: sampleCase.input,
        expectedOutput: sampleCase.expectedOutput,
        actualOutput: r.actualOutput,
        stderr: r.stderr,
      };
    }

    return {
      testIndex: idx,
      isSample: false,
      passed: r.passed,
      runtimeMs: r.runtimeMs,
      memoryKb: r.memoryKb,
      status: r.verdict,
      input: "",
      expectedOutput: "",
      actualOutput: "",
      stderr: "",
    };
  });

  // Create submission record
  const submission = await Submission.create({
    userId: req.user._id,
    interviewSessionId: interviewSessionId || null,
    problemId: problem._id,
    language,
    sourceCode,
    verdict: judging.verdict,
    passedCount: judging.passedCount,
    totalCount: judging.totalCount,
    runtimeMs: judging.runtimeMs,
    memoryKb: judging.memoryKb,
    perTestResults: sanitizedDbPerTestResults,
    failedTestIndex: judging.failedTestIndex,
    compileOutput: judging.compileOutput,
  });

  // Client response: sample results detailed, hidden failure index only
  const sampleResults = sanitizedDbPerTestResults.slice(0, sampleCount);

  res.status(200).json({
    success: true,
    submissionId: submission._id,
    verdict: judging.verdict,
    passedCount: judging.passedCount,
    totalCount: judging.totalCount,
    runtimeMs: judging.runtimeMs,
    memoryKb: judging.memoryKb,
    compileOutput: judging.compileOutput,
    failedTestIndex: judging.failedTestIndex,
    isFailedHidden: judging.failedTestIndex !== null && judging.failedTestIndex >= sampleCount,
    sampleResults,
  });
});

module.exports = {
  getProblems,
  getProblemBySlug,
  runCode,
  submitCode,
};
