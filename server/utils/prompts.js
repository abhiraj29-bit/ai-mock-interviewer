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

const buildDsaQualitativeReviewPrompt = ({
  problemTitle,
  problemDescription,
  language,
  sourceCode,
  verdict,
  passedCount,
  totalCount,
  runtimeMs,
}) =>
  [
    "You are an expert technical interviewer providing qualitative code commentary for a candidate's DSA submission.",
    "IMPORTANT: Correctness has ALREADY been objectively verified by the execution sandbox and test suite. Do NOT attempt to re-judge correctness or assign a pass/fail grade.",
    `Problem: ${problemTitle || "DSA Problem"}.`,
    `Description & Constraints: ${problemDescription || "Not provided."}`,
    `Language: ${language}.`,
    `Objective Execution Outcome: Verdict: ${verdict}, Passed: ${passedCount}/${totalCount} test cases, Runtime: ${runtimeMs}ms.`,
    "Candidate Source Code:",
    sourceCode || "// No code provided",
    "Provide constructive, senior-level qualitative feedback focusing on:",
    "1. Approach: Explain the algorithmic pattern used (e.g., hash map, two pointers, sliding window) and whether it is optimal or brute force.",
    "2. Time Complexity and Space Complexity in standard Big-O notation.",
    "3. Code quality: Readability, idiomatic style for the language, naming conventions, and edge-case handling.",
    "4. Specific suggestions for optimization or clean code practices.",
    'Return only valid JSON using this exact shape: {"approach":"","timeComplexity":"","spaceComplexity":"","strengths":[],"weaknesses":[],"suggestions":[]}.',
  ].join("\n");

module.exports = {
  buildQuestionPrompt,
  buildEvaluationPrompt,
  buildDsaQualitativeReviewPrompt,
};
