const AppError = require("./AppError");

const extractJSONObject = (text) => {
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}");

  if (start === -1 || end === -1 || end <= start) {
    throw new AppError("AI response did not contain valid JSON.", 502);
  }

  return text.slice(start, end + 1);
};

const parseJSONResponse = (text) => {
  try {
    return JSON.parse(extractJSONObject(text));
  } catch (error) {
    throw new AppError("Failed to parse AI JSON response.", 502);
  }
};

module.exports = { parseJSONResponse };

