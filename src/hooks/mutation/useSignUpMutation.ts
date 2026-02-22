import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { RegisterInput, User } from "@/lib/schemas";
import { useAuthStore } from "@/stores/useAuthStore";
export function useSignUpMutation() {
  const qc = useQueryClient();
  const setUser = useAuthStore((s) => s.setUser);

  return useMutation<User, Error, RegisterInput>({
    mutationFn: async (input: RegisterInput) => {
      await api.post("/auth/register", input);
      const resp = await api.get("/users/me");
      return resp.data as User;
    },
    onSuccess(user: User | null) {
      setUser(user ?? null);
      qc.setQueryData(["currentUser"], user);
    },
  });
}

export default useSignUpMutation;
