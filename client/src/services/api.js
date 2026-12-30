import axios from "axios";
import { STORAGE_KEY } from "../context/AuthContext";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
  timeout: 60000,
});

api.interceptors.request.use((config) => {
  const url = config.url || "";
  if (url.startsWith("/auth/login") || url.startsWith("/auth/register")) {
    return config;
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return config;
    }

    const { token } = JSON.parse(stored);
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
  }

  return config;
});

// Clear expired/invalid tokens and redirect to login
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(STORAGE_KEY);
      // Only redirect if not already on an auth page
      const path = window.location.pathname;
      if (path !== "/login" && path !== "/register") {
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
