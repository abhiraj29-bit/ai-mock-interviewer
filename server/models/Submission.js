const mongoose = require("mongoose");

const perTestResultSchema = new mongoose.Schema(
  {
    testIndex: { type: Number, required: true },
    isSample: { type: Boolean, default: false },
    passed: { type: Boolean, required: true },
    runtimeMs: { type: Number, default: 0 },
    memoryKb: { type: Number, default: 0 },
    status: { type: String, default: "" },
    // Only populated for sample cases; hidden cases leave these empty for security
    input: { type: String, default: "" },
    expectedOutput: { type: String, default: "" },
    actualOutput: { type: String, default: "" },
    stderr: { type: String, default: "" },
  },
  { _id: false }
);

const submissionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    interviewSessionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      index: true,
      default: null,
    },
    problemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Problem",
      required: true,
      index: true,
    },
    language: {
      type: String,
      required: true,
      enum: ["cpp", "java", "python", "javascript"],
    },
    sourceCode: {
      type: String,
      required: true,
    },
    verdict: {
      type: String,
      required: true,
      enum: [
        "Accepted",
        "Wrong Answer",
        "Time Limit Exceeded",
        "Memory Limit Exceeded",
        "Runtime Error",
        "Compilation Error",
        "Internal Error",
      ],
    },
    passedCount: {
      type: Number,
      required: true,
      default: 0,
    },
    totalCount: {
      type: Number,
      required: true,
      default: 0,
    },
    runtimeMs: {
      type: Number,
      default: 0,
    },
    memoryKb: {
      type: Number,
      default: 0,
    },
    perTestResults: {
      type: [perTestResultSchema],
      default: [],
    },
    failedTestIndex: {
      type: Number,
      default: null,
    },
    compileOutput: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
  }
);

module.exports = mongoose.model("Submission", submissionSchema);
