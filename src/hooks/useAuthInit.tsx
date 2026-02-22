import { useEffect } from "react";
import { api } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";

export default function AuthInit() {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // refresh cookies (if refresh token exists)
        await api.post("/auth/refresh");
        // then fetch current user
        const res = await api.get("/users/me");
        if (res?.data) setUser(res.data);
      } catch (err) {
        console.error("Auth initialization failed:", err);
      }
    };

    initAuth();
  }, [setUser]);

  return null;
}
