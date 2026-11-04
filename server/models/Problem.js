const mongoose = require("mongoose");

const testCaseSchema = new mongoose.Schema(
  {
    input: { type: String, required: true },
    expectedOutput: { type: String, required: true },
    explanation: { type: String, default: "" },
  },
  { _id: false }
);

const problemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      index: true,
      trim: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    difficulty: {
      type: String,
      required: true,
      enum: ["Easy", "Medium", "Hard"],
      index: true,
    },
    tags: [{ type: String, trim: true }],
    constraints: [{ type: String }],
    starterCode: {
      cpp: { type: String, required: true },
      java: { type: String, required: true },
      python: { type: String, required: true },
      javascript: { type: String, required: true },
    },
    driverCode: {
      type: {
        cpp: { type: String, default: "" },
        java: { type: String, default: "" },
        python: { type: String, default: "" },
        javascript: { type: String, default: "" },
      },
      select: false, // Never returned to client by default
      default: {},
    },
    timeLimitMs: {
      type: Number,
      default: 2000,
    },
    memoryLimitKb: {
      type: Number,
      default: 128000,
    },
    sampleTestCases: {
      type: [testCaseSchema],
      default: [],
    },
    hiddenTestCases: {
      type: [
        new mongoose.Schema(
          {
            input: { type: String, required: true },
            expectedOutput: { type: String, required: true },
          },
          { _id: false }
        ),
      ],
      select: false, // Never returned to client by default
      default: [],
    },
    checkerType: {
      type: String,
      enum: ["exact", "trimmed", "float-tolerance", "custom"],
      default: "trimmed",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Problem", problemSchema);
