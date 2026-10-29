const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const {
  VERDICTS,
  mapJudge0StatusToVerdict,
  computeOverallVerdict,
} = require("../services/executor/verdictMapper");

describe("Verdict Mapper", () => {
  it("maps Judge0 status 3 to Accepted", () => {
    const verdict = mapJudge0StatusToVerdict({ status_id: 3 });
    assert.equal(verdict, VERDICTS.ACCEPTED);
  });

  it("maps Judge0 status 4 to Wrong Answer", () => {
    const verdict = mapJudge0StatusToVerdict({ status_id: 4 });
    assert.equal(verdict, VERDICTS.WRONG_ANSWER);
  });

  it("maps Judge0 status 5 to Time Limit Exceeded", () => {
    const verdict = mapJudge0StatusToVerdict({ status_id: 5 });
    assert.equal(verdict, VERDICTS.TIME_LIMIT_EXCEEDED);
  });

  it("maps Judge0 status 6 to Compilation Error", () => {
    const verdict = mapJudge0StatusToVerdict({ status_id: 6 });
    assert.equal(verdict, VERDICTS.COMPILATION_ERROR);
  });

  it("maps Judge0 status 7-12 to Runtime Error", () => {
    [7, 8, 9, 10, 11, 12].forEach((id) => {
      const verdict = mapJudge0StatusToVerdict({ status_id: id });
      assert.equal(verdict, VERDICTS.RUNTIME_ERROR);
    });
  });

  it("maps status with memory limit exceeded correctly", () => {
    const verdict = mapJudge0StatusToVerdict(
      { status_id: 11, memory: 150000, status: { description: "Memory Limit Exceeded" } },
      128000
    );
    assert.equal(verdict, VERDICTS.MEMORY_LIMIT_EXCEEDED);
  });

  it("maps memory above limit to Memory Limit Exceeded even if status description is generic", () => {
    const verdict = mapJudge0StatusToVerdict({ status_id: 12, memory: 140000 }, 128000);
    assert.equal(verdict, VERDICTS.MEMORY_LIMIT_EXCEEDED);
  });

  it("computes overall verdict with correct precedence", () => {
    // Compilation Error takes top priority
    assert.equal(
      computeOverallVerdict([VERDICTS.ACCEPTED, VERDICTS.COMPILATION_ERROR, VERDICTS.WRONG_ANSWER]),
      VERDICTS.COMPILATION_ERROR
    );

    // Time Limit Exceeded over Wrong Answer
    assert.equal(
      computeOverallVerdict([VERDICTS.ACCEPTED, VERDICTS.TIME_LIMIT_EXCEEDED, VERDICTS.WRONG_ANSWER]),
      VERDICTS.TIME_LIMIT_EXCEEDED
    );

    // Runtime Error over Wrong Answer
    assert.equal(
      computeOverallVerdict([VERDICTS.ACCEPTED, VERDICTS.RUNTIME_ERROR, VERDICTS.WRONG_ANSWER]),
      VERDICTS.RUNTIME_ERROR
    );

    // Wrong Answer if one fails
    assert.equal(
      computeOverallVerdict([VERDICTS.ACCEPTED, VERDICTS.ACCEPTED, VERDICTS.WRONG_ANSWER]),
      VERDICTS.WRONG_ANSWER
    );

    // Accepted only if all accepted
    assert.equal(
      computeOverallVerdict([VERDICTS.ACCEPTED, VERDICTS.ACCEPTED, VERDICTS.ACCEPTED]),
      VERDICTS.ACCEPTED
    );
  });
});
