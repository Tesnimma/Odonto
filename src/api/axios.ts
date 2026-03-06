import axios, { type InternalAxiosRequestConfig } from "axios";
import { ENDPOINTS } from "../config/constants/endpoints";
import { STORAGE_KEYS } from "../config/constants/storageKeys";
import { ROUTES } from "../config/constants/routes";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);

  if (token) {
    config.headers.set("Authorization", `Bearer ${token}`);
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const { data } = await api.post(ENDPOINTS.AUTH.REFRESH);

        localStorage.setItem(STORAGE_KEYS.TOKEN, data.access_token);

        originalRequest.headers.set(
          "Authorization",
          `Bearer ${data.access_token}`,
        );

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem(STORAGE_KEYS.TOKEN);
        window.location.href = ROUTES.LOGIN;
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
