
import axios from "axios";
import { Navigate } from "react-router-dom";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// JWT token varsa otomatik ekle
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Merkezi hata yönetimi
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    } else if (status === 403) {
      window.location.href = "/403";
    } else if (status === 404) {
      window.location.href = "/404";
    } else if (status >= 500 || !error.response) {
      window.location.href = "/500";
    }

    return Promise.reject(error);
  }
);

export default api;
