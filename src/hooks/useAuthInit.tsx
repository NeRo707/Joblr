import { useEffect } from "react";
import { useUserStore } from "@/stores/useUserStore";
import { api } from "@/lib/axios";

export default function AuthInit() {
  const setUser = useUserStore((s) => s.setUser);

  useEffect(() => {
    const initAuth = async () => {
      try {
        const response = await api.post("/auth/refresh");
        if (response.data.user) {
          setUser(response.data.user);
        }
      } catch (err) {
        // 401 already handled by interceptor
        console.error("Auth initialization failed:", err);
      }
    };

    initAuth();
  }, [setUser]);

  return null;
}
