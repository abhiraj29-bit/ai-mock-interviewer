import api from "./api";

export const executeCode = async ({ language, code, question }) => {
  const { data } = await api.post("/execute", { language, code, question });
  return data;
};
