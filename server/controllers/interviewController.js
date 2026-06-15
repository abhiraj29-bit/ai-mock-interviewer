const Interview = require("../models/Interview");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const { generateQuestions, evaluateInterview } = require("../services/interviewService");

const allowedRoles = ["MERN", "DSA", "Java Backend", "HR"];
const allowedDifficulties = ["Easy", "Medium", "Hard"];

const startInterview = catchAsync(async (req, res) => {
  const { role, difficulty } = req.body;

  if (!allowedRoles.includes(role)) {
    throw new AppError("Invalid role selected.", 400);
  }

  if (!allowedDifficulties.includes(difficulty)) {
    throw new AppError("Invalid difficulty selected.", 400);
  }

  const interview = await generateQuestions({
    userId: req.user._id,
    role,
    difficulty,
  });

  res.status(201).json({
    success: true,
    message: "Interview generated successfully.",
    interview,
  });
});

const submitInterview = catchAsync(async (req, res) => {
  const { interviewId, answers } = req.body;

  if (!interviewId) {
    throw new AppError("Interview ID is required.", 400);
  }

  const interview = await Interview.findOne({
    _id: interviewId,
    userId: req.user._id,
  });

  if (!interview) {
    throw new AppError("Interview not found.", 404);
  }

  const updatedInterview = await evaluateInterview(interview, answers);

  res.status(200).json({
    success: true,
    message: "Interview submitted and evaluated successfully.",
    interview: updatedInterview,
  });
});

const getHistory = catchAsync(async (req, res) => {
  const interviews = await Interview.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .select("role difficulty score createdAt");

  res.status(200).json({
    success: true,
    interviews,
  });
});

const getInterviewById = catchAsync(async (req, res) => {
  const interview = await Interview.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!interview) {
    throw new AppError("Interview not found.", 404);
  }

  res.status(200).json({
    success: true,
    interview,
  });
});

module.exports = {
  startInterview,
  submitInterview,
  getHistory,
  getInterviewById,
};

