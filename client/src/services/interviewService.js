import api from "./api";

export const startInterview = async (payload) => {
  const { data } = await api.post("/interview/start", payload);
  return data;
};

export const submitInterview = async (payload) => {
  const { data } = await api.post("/interview/submit", payload);
  return data;
};

export const fetchHistory = async () => {
  const { data } = await api.get("/interview/history");
  return data;
};

export const fetchInterviewById = async (id) => {
  const { data } = await api.get(`/interview/${id}`);
  return data;
};

