import { useEffect } from "react";
import { useUserStore } from "@/stores/useUserStore";

export default function AuthInit() {
  const setUser = useUserStore((s) => s.setUser);
  const clearUser = useUserStore((s) => s.clearUser);

  useEffect(() => {
    let mounted = true;

    async function init() {
      try {
        // Try refresh endpoint (uses http-only cookie)
        const res = await fetch("http://localhost:3000/auth/refresh", {
          method: "POST",
          credentials: "include",
        });

        if (!mounted) return;

        if (!res.ok) {
          // Refresh failed; clear user state. Tokens are stored in cookies.
          clearUser();
          return;
        }

        const data = await res.json();

        // Do not store tokens in localStorage. Backend stores refresh token in http-only cookie.
        if (data.user) {
          setUser(data.user);
        }
      } catch (err: unknown) {
        clearUser();
        console.error(
          "Auth initialization failed:",
          err instanceof Error ? err.message : err,
        );
      }
    }

    init();

    return () => {
      mounted = false;
    };
  }, [setUser, clearUser]);

  return null;
}
