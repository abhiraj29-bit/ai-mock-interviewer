const Interview = require("../models/Interview");
const Problem = require("../models/Problem");
const Submission = require("../models/Submission");
const AppError = require("../utils/AppError");
const {
  buildQuestionPrompt,
  buildEvaluationPrompt,
  buildDsaQualitativeReviewPrompt,
} = require("../utils/prompts");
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

const generateQuestions = async ({ userId, role, difficulty, resume, durationMinutes = 45 }) => {
  // If DSA role, randomly sample problems matching the difficulty so each interview is fresh
  if (role === "DSA") {
    // If database has fewer problems than catalog, auto-seed/update so all problems are available
    const count = await Problem.countDocuments();
    const { problemsData } = require("../seeds/seedProblems");
    const { curatedProblems } = require("../seeds/data/curatedProblems");
    const all = [...problemsData, ...curatedProblems];

    if (count < all.length) {
      try {
        for (const prob of all) {
          await Problem.findOneAndUpdate({ slug: prob.slug }, prob, { upsert: true, new: true });
        }
      } catch (seedErr) {
        console.error("Auto-seeding DSA problems failed:", seedErr);
      }
    }

    // Randomly sample up to 5 problems of the requested difficulty
    let problems = await Problem.aggregate([
      { $match: { difficulty } },
      { $sample: { size: 5 } },
    ]);

    // If fewer than 3 problems exist for this specific difficulty, backfill with randomly sampled problems
    if (!problems || problems.length < 3) {
      const existingIds = (problems || []).map((p) => p._id);
      const needed = 5 - (problems ? problems.length : 0);
      const backfill = await Problem.aggregate([
        { $match: { _id: { $nin: existingIds } } },
        { $sample: { size: needed } },
      ]);
      problems = [...(problems || []), ...backfill];
    }

    if (problems && problems.length > 0) {
      // In-place Fisher-Yates shuffle
      for (let i = problems.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [problems[i], problems[j]] = [problems[j], problems[i]];
      }

      const questions = problems.map((p) => p.title);
      const problemIds = problems.map((p) => p._id);

      return Interview.create({
        userId,
        role,
        difficulty,
        questions,
        problemIds,
        durationMinutes,
      });
    }
  }

  // Non-DSA dynamic generation via Gemini, with robust curated fallback
  let questions = [];
  try {
    const prompt = buildQuestionPrompt({ role, difficulty, resume });
    const aiResponse = await generateStructuredResponse(prompt);
    questions = Array.isArray(aiResponse.questions)
      ? aiResponse.questions
          .slice(0, 5)
          .map((question) => normalizeQuestion(question, role))
          .filter(Boolean)
      : [];
  } catch (aiErr) {
    console.warn(
      `[Gemini API Warning] Dynamic generation unavailable (${aiErr.message}). Using curated question bank fallback for ${role} (${difficulty}).`
    );
    const { getFallbackQuestions } = require("../seeds/data/fallbackQuestions");
    questions = getFallbackQuestions(role, difficulty);
  }

  if (questions.length < 5) {
    const { getFallbackQuestions } = require("../seeds/data/fallbackQuestions");
    const fallback = getFallbackQuestions(role, difficulty);
    questions = [...questions, ...fallback].slice(0, 5);
  }

  return Interview.create({
    userId,
    role,
    difficulty,
    questions,
    durationMinutes,
  });
};

const evaluateInterview = async (interview, answers) => {
  // Check if DSA interview with real problems
  if (interview.role === "DSA" && Array.isArray(interview.problemIds) && interview.problemIds.length > 0) {
    await interview.populate("problemIds");

    const evaluations = [];
    const normalizedAnswers = [];

    for (let index = 0; index < interview.problemIds.length; index += 1) {
      const problem = interview.problemIds[index];
      // Retrieve best submission (Accepted preferred, or highest passedCount, or latest)
      const submissions = await Submission.find({
        interviewSessionId: interview._id,
        problemId: problem._id,
      }).sort({ passedCount: -1, createdAt: -1 });

      const bestSubmission = submissions[0];

      if (bestSubmission) {
        normalizedAnswers.push(bestSubmission.sourceCode);
        const score = Math.round((bestSubmission.passedCount / (bestSubmission.totalCount || 1)) * 10);

        // Request qualitative AI commentary strictly AFTER the objective verdict
        let qualitative = {
          approach: "Automated analysis",
          timeComplexity: "Assessed via runtime execution",
          spaceComplexity: "Assessed via memory execution",
          strengths: [`Passed ${bestSubmission.passedCount}/${bestSubmission.totalCount} test cases.`],
          weaknesses: bestSubmission.verdict !== "Accepted" ? [`Submission received verdict: ${bestSubmission.verdict}`] : [],
          suggestions: [],
        };

        try {
          const aiPrompt = buildDsaQualitativeReviewPrompt({
            problemTitle: problem.title,
            problemDescription: problem.description,
            language: bestSubmission.language,
            sourceCode: bestSubmission.sourceCode,
            verdict: bestSubmission.verdict,
            passedCount: bestSubmission.passedCount,
            totalCount: bestSubmission.totalCount,
            runtimeMs: bestSubmission.runtimeMs,
          });
          const aiResult = await generateStructuredResponse(aiPrompt);
          if (aiResult) {
            qualitative = {
              approach: aiResult.approach || qualitative.approach,
              timeComplexity: aiResult.timeComplexity || qualitative.timeComplexity,
              spaceComplexity: aiResult.spaceComplexity || qualitative.spaceComplexity,
              strengths: Array.isArray(aiResult.strengths) && aiResult.strengths.length ? aiResult.strengths : qualitative.strengths,
              weaknesses: Array.isArray(aiResult.weaknesses) ? aiResult.weaknesses : qualitative.weaknesses,
              suggestions: Array.isArray(aiResult.suggestions) ? aiResult.suggestions : [],
            };
          }
        } catch {
          // Graceful fallback: do not fail interview evaluation if AI qualitative review encounters rate limit
        }

        evaluations.push({
          question: problem.title,
          answer: bestSubmission.sourceCode,
          score,
          verdict: bestSubmission.verdict,
          passedCount: bestSubmission.passedCount,
          totalCount: bestSubmission.totalCount,
          runtimeMs: bestSubmission.runtimeMs,
          memoryKb: bestSubmission.memoryKb,
          attemptsCount: submissions.length,
          strengths: qualitative.strengths,
          weaknesses: qualitative.weaknesses,
          suggestions: qualitative.suggestions,
        });
      } else {
        normalizedAnswers.push(answers[index] || "");
        evaluations.push({
          question: problem.title,
          answer: answers[index] || "",
          score: 0,
          verdict: "No Submission",
          passedCount: 0,
          totalCount: (problem.sampleTestCases?.length || 0) + 1,
          runtimeMs: 0,
          memoryKb: 0,
          attemptsCount: 0,
          strengths: [],
          weaknesses: ["No code submitted for this problem."],
          suggestions: ["Write and submit code to run against the test suite."],
        });
      }
    }

    const totalScore = evaluations.reduce((sum, item) => sum + item.score, 0);
    const overallScore = Math.round((totalScore / (interview.problemIds.length * 10)) * 100);
    const fullySolved = evaluations.filter((e) => e.verdict === "Accepted").length;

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
      summary: `DSA Interview: You solved ${fullySolved} of ${interview.problemIds.length} problems with an overall test case score of ${overallScore}%.`,
    };

    await interview.save();
    return interview;
  }

  // Non-DSA Interview flow (MERN, HR, Java Backend)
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
    let result = null;

    try {
      const prompt = buildEvaluationPrompt({
        question,
        answer,
        role: interview.role,
        difficulty: interview.difficulty,
      });
      result = await generateStructuredResponse(prompt);
    } catch (evalErr) {
      console.warn(`[Gemini API Warning] Evaluation unavailable (${evalErr.message}). Using rubric fallback.`);
      const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;
      let score = 0;
      let strengths = [];
      let weaknesses = [];
      let suggestions = [];

      if (!answer.trim()) {
        score = 0;
        weaknesses.push("No response provided.");
        suggestions.push("Provide an answer explaining your technical approach and thought process.");
      } else if (wordCount < 15) {
        score = 3;
        strengths.push("Provided an initial response.");
        weaknesses.push("Answer is very brief and lacks detail or architectural context.");
        suggestions.push("Elaborate on core mechanisms, edge cases, and performance implications.");
      } else if (wordCount < 50) {
        score = 6;
        strengths.push("Directly addressed the core concepts of the question.");
        weaknesses.push("Could provide deeper technical depth or concrete code examples.");
        suggestions.push("Consider discussing trade-offs, scalability considerations, or production metrics.");
      } else {
        score = 8;
        strengths.push("Comprehensive answer with solid explanation of underlying concepts.");
        strengths.push("Demonstrated clear understanding of best practices.");
        suggestions.push("Highlight specific production war-stories, edge cases, or optimizations where applicable.");
      }

      result = { score, strengths, weaknesses, suggestions };
    }

    evaluations.push({
      question,
      answer,
      score: Number.isFinite(result?.score) ? Math.max(0, Math.min(10, Math.round(result.score))) : 0,
      strengths: Array.isArray(result?.strengths) ? result.strengths : [],
      weaknesses: Array.isArray(result?.weaknesses) ? result.weaknesses : [],
      suggestions: Array.isArray(result?.suggestions) ? result.suggestions : [],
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
