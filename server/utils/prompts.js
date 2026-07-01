const getRoleSpecificQuestionInstructions = (role, difficulty) => {
  if (role === "DSA") {
    return [
      `Generate 5 LeetCode-style DSA coding interview problems for a candidate.`,
      `Difficulty: ${difficulty}.`,
      "Focus on practical problem-solving, not theory definitions.",
      "Use common interview patterns such as arrays, strings, hashing, sliding window, two pointers, stacks, queues, linked lists, trees, graphs, recursion, dynamic programming, heaps, binary search, or greedy techniques.",
      "Each question must feel like a real coding platform problem, not a discussion prompt.",
      "For each question include a title, problem statement, input/output expectation, at least one example, constraints, and what the candidate should implement.",
      "Do not ask conceptual questions like 'What is DFS?' or 'Explain dynamic programming.'",
      "Keep each question concise but concrete, similar to LeetCode or coding platform interview prompts.",
    ].join(" ");
  }

  return [
    `Generate 5 interview questions for a ${role} candidate.`,
    `Difficulty: ${difficulty}.`,
    "Questions should be concise, realistic, and non-duplicative.",
  ].join(" ");
};

const getRoleSpecificEvaluationInstructions = (role) => {
  if (role === "DSA") {
    return [
      "Evaluate this as a coding interview response.",
      "Reward correct approach, algorithm choice, edge-case handling, time complexity awareness, and clear explanation.",
      "If the candidate provides a brute-force solution, mention that and suggest a more optimal one when relevant.",
      "For weak answers, explain what is missing in the algorithmic reasoning.",
    ].join(" ");
  }

  return "Evaluate this interview answer.";
};

const buildResumeContext = (resume) => {
  if (!resume?.parsedData) {
    return "";
  }

  const data = resume.parsedData;
  const experience = (data.experience || [])
    .map((item) => `${item.role || "Role"} at ${item.company || "Company"}: ${(item.highlights || []).join("; ")}`)
    .join(" | ");
  const projects = (data.projects || [])
    .map((item) => `${item.name || "Project"}: ${item.description || ""} ${(item.technologies || []).join(", ")}`)
    .join(" | ");

  return [
    "Use this candidate resume context to personalize the interview questions.",
    `Candidate summary: ${data.summary || "Not available"}.`,
    `Skills: ${(data.skills || []).join(", ") || "Not available"}.`,
    `Experience: ${experience || "Not available"}.`,
    `Projects: ${projects || "Not available"}.`,
    `Suggested roles from resume: ${(data.suggestedRoles || []).join(", ") || "Not available"}.`,
    "Ask questions that connect to the candidate's actual skills, projects, and experience where relevant.",
    "Do not mention that you were given resume context.",
  ].join(" ");
};

const buildQuestionPrompt = ({ role, difficulty, resume }) =>
  [
    getRoleSpecificQuestionInstructions(role, difficulty),
    buildResumeContext(resume),
    role === "DSA"
      ? 'Return only valid JSON using this exact shape: {"questions":[{"title":"","problem_statement":"","input_output_expectation":"","example":{"input":"","output":""},"constraints":"","implementation":""},{"title":"","problem_statement":"","input_output_expectation":"","example":{"input":"","output":""},"constraints":"","implementation":""},{"title":"","problem_statement":"","input_output_expectation":"","example":{"input":"","output":""},"constraints":"","implementation":""},{"title":"","problem_statement":"","input_output_expectation":"","example":{"input":"","output":""},"constraints":"","implementation":""},{"title":"","problem_statement":"","input_output_expectation":"","example":{"input":"","output":""},"constraints":"","implementation":""}]}.'
      : 'Return only valid JSON using this exact shape: {"questions":["question 1","question 2","question 3","question 4","question 5"]}.',
  ]
    .filter(Boolean)
    .join(" ");

const buildEvaluationPrompt = ({ question, answer, role, difficulty }) =>
  [
    getRoleSpecificEvaluationInstructions(role),
    `Role: ${role}.`,
    `Difficulty: ${difficulty}.`,
    `Question: ${question}`,
    `Answer: ${answer || "No answer provided."}`,
    'Return only valid JSON using this exact shape: {"score":0,"strengths":[],"weaknesses":[],"suggestions":[]}.',
    "Score must be an integer from 0 to 10.",
  ].join(" ");

module.exports = {
  buildQuestionPrompt,
  buildEvaluationPrompt,
};
