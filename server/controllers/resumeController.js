const Resume = require("../models/Resume");
const catchAsync = require("../utils/catchAsync");
const { extractTextFromFile, parseResumeWithAI } = require("../services/resumeParserService");

const uploadResume = catchAsync(async (req, res) => {
  const rawResumeText = await extractTextFromFile(req.file);
  const { rawText, parsedData } = await parseResumeWithAI(rawResumeText);

  const resume = await Resume.create({
    userId: req.user._id,
    fileName: req.file.originalname,
    fileType: req.file.mimetype,
    rawText,
    parsedData,
  });

  res.status(201).json({
    success: true,
    message: "Resume parsed successfully.",
    resume,
  });
});

const getLatestResume = catchAsync(async (req, res) => {
  const resume = await Resume.findOne({ userId: req.user._id }).sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    resume,
  });
});

const getResumeHistory = catchAsync(async (req, res) => {
  const resumes = await Resume.find({ userId: req.user._id })
    .sort({ createdAt: -1 })
    .select("fileName fileType parsedData.name parsedData.email parsedData.suggestedRoles createdAt");

  res.status(200).json({
    success: true,
    resumes,
  });
});

module.exports = {
  uploadResume,
  getLatestResume,
  getResumeHistory,
};

