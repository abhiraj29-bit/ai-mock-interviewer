const VERDICTS = {
  ACCEPTED: "Accepted",
  WRONG_ANSWER: "Wrong Answer",
  TIME_LIMIT_EXCEEDED: "Time Limit Exceeded",
  MEMORY_LIMIT_EXCEEDED: "Memory Limit Exceeded",
  RUNTIME_ERROR: "Runtime Error",
  COMPILATION_ERROR: "Compilation Error",
  INTERNAL_ERROR: "Internal Error",
};

/**
 * Maps a single Judge0 submission result to a domain verdict.
 * @param {object} result - Judge0 submission result
 * @param {number} [memoryLimitKb] - Optional problem memory limit in KB
 * @returns {string} One of VERDICTS values
 */
const mapJudge0StatusToVerdict = (result, memoryLimitKb) => {
  if (!result || typeof result.status_id !== "number") {
    return VERDICTS.INTERNAL_ERROR;
  }

  const { status_id, status, memory } = result;
  const statusDesc = (status?.description || "").toLowerCase();

  // Check for memory limit exceedance
  if (
    statusDesc.includes("memory") ||
    (memoryLimitKb && typeof memory === "number" && memory > memoryLimitKb)
  ) {
    return VERDICTS.MEMORY_LIMIT_EXCEEDED;
  }

  switch (status_id) {
    case 3:
      return VERDICTS.ACCEPTED;
    case 4:
      return VERDICTS.WRONG_ANSWER;
    case 5:
      return VERDICTS.TIME_LIMIT_EXCEEDED;
    case 6:
      return VERDICTS.COMPILATION_ERROR;
    case 7:
    case 8:
    case 9:
    case 10:
    case 11:
    case 12:
      return VERDICTS.RUNTIME_ERROR;
    case 13:
    case 14:
      return VERDICTS.INTERNAL_ERROR;
    default:
      return VERDICTS.INTERNAL_ERROR;
  }
};

/**
 * Computes aggregate verdict across multiple test case verdicts.
 * Follows standard judging precedence: Compilation Error > Internal Error > TLE > MLE > Runtime Error > Wrong Answer > Accepted.
 * @param {string[]} verdicts - Array of individual test verdicts
 * @returns {string} Aggregate verdict
 */
const computeOverallVerdict = (verdicts = []) => {
  if (!verdicts.length) {
    return VERDICTS.INTERNAL_ERROR;
  }

  if (verdicts.includes(VERDICTS.COMPILATION_ERROR)) {
    return VERDICTS.COMPILATION_ERROR;
  }
  if (verdicts.includes(VERDICTS.INTERNAL_ERROR)) {
    return VERDICTS.INTERNAL_ERROR;
  }
  if (verdicts.includes(VERDICTS.TIME_LIMIT_EXCEEDED)) {
    return VERDICTS.TIME_LIMIT_EXCEEDED;
  }
  if (verdicts.includes(VERDICTS.MEMORY_LIMIT_EXCEEDED)) {
    return VERDICTS.MEMORY_LIMIT_EXCEEDED;
  }
  if (verdicts.includes(VERDICTS.RUNTIME_ERROR)) {
    return VERDICTS.RUNTIME_ERROR;
  }
  if (verdicts.includes(VERDICTS.WRONG_ANSWER)) {
    return VERDICTS.WRONG_ANSWER;
  }

  const allAccepted = verdicts.every((v) => v === VERDICTS.ACCEPTED);
  return allAccepted ? VERDICTS.ACCEPTED : VERDICTS.WRONG_ANSWER;
};

module.exports = {
  VERDICTS,
  mapJudge0StatusToVerdict,
  computeOverallVerdict,
};
