import { useEffect } from "react";
import { useUserStore } from "@/stores/useUserStore";
import { api } from "@/lib/axios";

export default function AuthInit() {
  const setUser = useUserStore((s) => s.setUser);

  useEffect(() => {
    const initAuth = async () => {
      try {
        // refresh cookies (if refresh token exists)
        await api.post("/auth/refresh");
        // then fetch current user (GET /users/profile returns user directly)
        const res = await api.get("/users/profile");
        if (res?.data) setUser(res.data);
      } catch (err) {
        // 401 already handled by interceptor
        console.error("Auth initialization failed:", err);
      }
    };

    initAuth();
  }, [setUser]);

  return null;
}
