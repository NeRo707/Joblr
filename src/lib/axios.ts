// lib/axios.ts - Keep it simple
import { useAuthStore } from "@/stores/useAuthStore";
import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const reqUrl = error.config?.url ?? "";
    if (status === 401) {
      // Only clear auth when refresh endpoint explicitly fails —
      // avoid clearing on transient 401s from other endpoints.
      if (reqUrl.includes("/auth/refresh")) {
        useAuthStore.getState().clearUser();
      }
    }
    return Promise.reject(error);
  },
);

export default api;
