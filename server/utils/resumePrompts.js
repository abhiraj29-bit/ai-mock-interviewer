const buildResumeParsePrompt = (resumeText) =>
  [
    "Parse this resume into structured JSON for an interview preparation app.",
    "Return only valid JSON using this exact shape:",
    '{"name":"","email":"","phone":"","location":"","summary":"","skills":[],"experience":[{"company":"","role":"","duration":"","highlights":[]}],"education":[{"institution":"","degree":"","year":""}],"projects":[{"name":"","description":"","technologies":[]}],"certifications":[],"improvements":[],"suggestedRoles":[]}.',
    "Use empty strings or empty arrays when information is missing.",
    "Keep improvements practical and specific to making the resume stronger.",
    "Resume text:",
    resumeText,
  ].join(" ");

module.exports = { buildResumeParsePrompt };

