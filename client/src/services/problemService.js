import api from "./api";

export const fetchProblems = async () => {
  const { data } = await api.get("/problems");
  return data;
};

export const fetchProblemBySlug = async (slug) => {
  const { data } = await api.get(`/problems/${slug}`);
  return data;
};

export const runProblemCode = async (slug, { language, sourceCode, customInput }) => {
  const { data } = await api.post(`/problems/${slug}/run`, {
    language,
    sourceCode,
    customInput,
  });
  return data;
};

export const submitProblemCode = async (slug, { language, sourceCode, interviewSessionId }) => {
  const { data } = await api.post(`/problems/${slug}/submit`, {
    language,
    sourceCode,
    interviewSessionId,
  });
  return data;
};
