// src/services/api.js
// Axios instance configured for our backend API

import axios from "axios";

// Create axios instance with base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// REQUEST INTERCEPTOR — Attach JWT token to every request
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR — Handle auth errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If 401, clear storage and redirect to login
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// ===== AUTH API =====
export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login: (data) => api.post("/auth/login", data),
  getMe: () => api.get("/auth/me"),
};

// ===== TASKS API =====
export const tasksAPI = {
  getAll: (params) => api.get("/tasks", { params }),
  create: (data) => api.post("/tasks", data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
  getStats: () => api.get("/tasks/stats"),
};

// ===== AI API =====
export const aiAPI = {
  generateTasks: (data) => api.post("/ai/generate-tasks", data),
  breakdown: (data) => api.post("/ai/breakdown", data),
  suggest: (data) => api.post("/ai/suggest", data),
  dailyPlan: (data) => api.post("/ai/daily-plan", data),
};

export default api;
