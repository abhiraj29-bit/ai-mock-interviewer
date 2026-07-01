const Interview = require("../models/Interview");
const AppError = require("../utils/AppError");
const { buildQuestionPrompt, buildEvaluationPrompt } = require("../utils/prompts");
const { generateStructuredResponse } = require("./geminiService");

const dedupeList = (items = []) => [...new Set(items.filter(Boolean))];

const stringifyValue = (value) => {
  if (!value) {
    return "";
  }

  if (typeof value === "string") {
    return value;
  }

  return JSON.stringify(value);
};

const formatDsaQuestion = (question) => {
  if (typeof question === "string") {
    return question;
  }

  if (!question || typeof question !== "object") {
    return "";
  }

  const example = question.example || question.examples?.[0] || {};

  return [
    question.title ? `${question.title}` : "DSA Problem",
    "",
    "Problem Statement:",
    stringifyValue(question.problem_statement || question.problemStatement || question.statement),
    "",
    "Input/Output:",
    stringifyValue(question.input_output_expectation || question.inputOutputExpectation || question.inputOutput),
    "",
    "Example:",
    example.input || example.output
      ? `Input: ${stringifyValue(example.input)}\nOutput: ${stringifyValue(example.output)}`
      : stringifyValue(question.example || question.examples),
    "",
    "Constraints:",
    stringifyValue(question.constraints),
    "",
    "Implement:",
    stringifyValue(question.implementation || question.what_to_implement || question.function_signature || question.expected_function),
  ]
    .filter((line) => line !== "")
    .join("\n");
};

const normalizeQuestion = (question, role) => {
  if (role === "DSA") {
    return formatDsaQuestion(question);
  }

  return typeof question === "string" ? question : stringifyValue(question);
};

const generateQuestions = async ({ userId, role, difficulty, resume }) => {
  const prompt = buildQuestionPrompt({ role, difficulty, resume });
  const aiResponse = await generateStructuredResponse(prompt);
  const questions = Array.isArray(aiResponse.questions)
    ? aiResponse.questions
        .slice(0, 5)
        .map((question) => normalizeQuestion(question, role))
        .filter(Boolean)
    : [];

  if (questions.length !== 5) {
    throw new AppError("AI did not return exactly 5 questions.", 502);
  }

  return Interview.create({
    userId,
    role,
    difficulty,
    questions,
  });
};

const evaluateInterview = async (interview, answers) => {
  if (!Array.isArray(answers) || answers.length !== interview.questions.length) {
    throw new AppError("Please provide an answer for each question.", 400);
  }

  const normalizedAnswers = answers.map((answer) =>
    typeof answer === "string" ? answer.trim() : ""
  );

  const evaluations = [];

  for (let index = 0; index < interview.questions.length; index += 1) {
    const question = interview.questions[index];
    const answer = normalizedAnswers[index] || "";
    const prompt = buildEvaluationPrompt({
      question,
      answer,
      role: interview.role,
      difficulty: interview.difficulty,
    });

    const result = await generateStructuredResponse(prompt);

    evaluations.push({
      question,
      answer,
      score: Number.isFinite(result.score) ? Math.max(0, Math.min(10, Math.round(result.score))) : 0,
      strengths: Array.isArray(result.strengths) ? result.strengths : [],
      weaknesses: Array.isArray(result.weaknesses) ? result.weaknesses : [],
      suggestions: Array.isArray(result.suggestions) ? result.suggestions : [],
    });
  }

  const totalScore = evaluations.reduce((sum, item) => sum + item.score, 0);
  const overallScore = Math.round((totalScore / (interview.questions.length * 10)) * 100);

  const strengths = dedupeList(evaluations.flatMap((item) => item.strengths));
  const weaknesses = dedupeList(evaluations.flatMap((item) => item.weaknesses));
  const suggestions = dedupeList(evaluations.flatMap((item) => item.suggestions));

  interview.answers = normalizedAnswers;
  interview.evaluations = evaluations;
  interview.score = overallScore;
  interview.feedback = {
    strengths,
    weaknesses,
    suggestions,
    summary: `You scored ${overallScore}%. Focus on improving the weaker areas and practice more role-specific answers.`,
  };

  await interview.save();
  return interview;
};

module.exports = { generateQuestions, evaluateInterview };
