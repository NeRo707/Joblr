// lib/axios.ts - Keep it simple
import axios from "axios";
import { useUserStore } from "@/stores/useUserStore";

export const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Just clear user on 401, let route protection handle redirects
    if (error.response?.status === 401) {
      useUserStore.getState().clearUser();
    }

    return Promise.reject(error);
  },
);
