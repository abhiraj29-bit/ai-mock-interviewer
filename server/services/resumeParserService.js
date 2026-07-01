const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");
const AppError = require("../utils/AppError");
const { buildResumeParsePrompt } = require("../utils/resumePrompts");
const { generateStructuredResponse } = require("./geminiService");

const MAX_RESUME_TEXT_LENGTH = 20000;

const extractTextFromFile = async (file) => {
  if (!file) {
    throw new AppError("Resume file is required.", 400);
  }

  if (file.mimetype === "application/pdf") {
    const parser = new PDFParse({ data: file.buffer });
    const data = await parser.getText();
    await parser.destroy();
    return data.text;
  }

  if (file.mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document") {
    const data = await mammoth.extractRawText({ buffer: file.buffer });
    return data.value;
  }

  if (file.mimetype === "text/plain") {
    return file.buffer.toString("utf-8");
  }

  throw new AppError("Unsupported resume file type.", 400);
};

const cleanText = (text) =>
  text
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_RESUME_TEXT_LENGTH);

const parseResumeWithAI = async (rawText) => {
  const cleanedText = cleanText(rawText);

  if (!cleanedText || cleanedText.length < 30) {
    throw new AppError("Could not extract enough readable text from this resume.", 400);
  }

  const parsedData = await generateStructuredResponse(buildResumeParsePrompt(cleanedText));

  return {
    rawText: cleanedText,
    parsedData: {
      name: parsedData.name || "",
      email: parsedData.email || "",
      phone: parsedData.phone || "",
      location: parsedData.location || "",
      summary: parsedData.summary || "",
      skills: Array.isArray(parsedData.skills) ? parsedData.skills : [],
      experience: Array.isArray(parsedData.experience) ? parsedData.experience : [],
      education: Array.isArray(parsedData.education) ? parsedData.education : [],
      projects: Array.isArray(parsedData.projects) ? parsedData.projects : [],
      certifications: Array.isArray(parsedData.certifications) ? parsedData.certifications : [],
      improvements: Array.isArray(parsedData.improvements) ? parsedData.improvements : [],
      suggestedRoles: Array.isArray(parsedData.suggestedRoles) ? parsedData.suggestedRoles : [],
    },
  };
};

module.exports = { extractTextFromFile, parseResumeWithAI };
