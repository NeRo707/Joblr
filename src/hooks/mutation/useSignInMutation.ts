import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { LoginInput, User } from "@/lib/schemas";
import { api } from "@/lib/axios";
import { useAuthStore } from "@/stores/useAuthStore";

export function useSignInMutation() {
  const qc = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation<User, Error, LoginInput>({
    mutationFn: async (input: LoginInput) => {
      await api.post("/auth/login", input);
      const resp = await api.get("/users/me");
      return resp.data as User; // not resp.data
    },
    onSuccess(user: User) {
      setUser(user);
      qc.setQueryData(["currentUser"], user);
      qc.invalidateQueries({ queryKey: ["jobs", "mine"] });
    },
  });
}

export default useSignInMutation;
