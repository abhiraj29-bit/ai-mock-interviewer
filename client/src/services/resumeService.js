import api from "./api";

export const uploadResume = async (file) => {
  const formData = new FormData();
  formData.append("resume", file);

  const { data } = await api.post("/resume/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return data;
};

export const fetchLatestResume = async () => {
  const { data } = await api.get("/resume/latest");
  return data;
};

export const fetchResumeHistory = async () => {
  const { data } = await api.get("/resume/history");
  return data;
};

