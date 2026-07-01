const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const { generateStructuredResponse } = require("../services/geminiService");

const supportedLanguages = ["cpp", "java", "python"];

const languageLabels = {
  cpp: "C++",
  java: "Java",
  python: "Python",
};

const buildCodeReviewPrompt = ({ language, code, question }) =>
  [
    "Review this DSA coding interview answer. Do not execute code. Analyze it like a senior interviewer.",
    `Language: ${languageLabels[language] || language}.`,
    `Question: ${question || "No question provided."}`,
    "Return only valid JSON using this exact shape:",
    '{"summary":"","correctness":"","timeComplexity":"","spaceComplexity":"","edgeCases":[],"issues":[],"suggestions":[],"score":0}.',
    "Score must be an integer from 0 to 10.",
    "Code:",
    code,
  ].join(" ");

const formatReviewOutput = (review) =>
  [
    `Score: ${Number.isFinite(review.score) ? review.score : 0}/10`,
    "",
    `Summary: ${review.summary || "No summary returned."}`,
    "",
    `Correctness: ${review.correctness || "Not assessed."}`,
    `Time Complexity: ${review.timeComplexity || "Not assessed."}`,
    `Space Complexity: ${review.spaceComplexity || "Not assessed."}`,
    "",
    "Edge Cases:",
    ...(Array.isArray(review.edgeCases) && review.edgeCases.length ? review.edgeCases : ["No edge cases returned."]).map(
      (item) => `- ${item}`
    ),
    "",
    "Issues:",
    ...(Array.isArray(review.issues) && review.issues.length ? review.issues : ["No major issues returned."]).map(
      (item) => `- ${item}`
    ),
    "",
    "Suggestions:",
    ...(Array.isArray(review.suggestions) && review.suggestions.length
      ? review.suggestions
      : ["No suggestions returned."]).map((item) => `- ${item}`),
  ].join("\n");

const executeCode = catchAsync(async (req, res) => {
  const { language, code, question } = req.body;

  if (!code || !code.trim()) {
    throw new AppError("Code is required.", 400);
  }

  if (!supportedLanguages.includes(language)) {
    throw new AppError("Unsupported language. Use cpp, java, or python.", 400);
  }

  try {
    const review = await generateStructuredResponse(buildCodeReviewPrompt({ language, code, question }));
    const output = formatReviewOutput(review);

    res.status(200).json({
      success: true,
      language,
      provider: "gemini-code-review",
      status: "Reviewed",
      stdout: output,
      stderr: "",
      output,
      review,
    });
  } catch (error) {
    if (error.isOperational) {
      throw error;
    }

    res.status(502).json({
      success: false,
      message: "Unable to review code with AI. Please try again.",
    });
  }
});

module.exports = { executeCode };
