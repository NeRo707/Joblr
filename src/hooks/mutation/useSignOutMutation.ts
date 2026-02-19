import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "@/stores/useAuthStore";
import { api } from "@/lib/axios";

export function useSignOutMutation() {
  const qc = useQueryClient();
  const clearUser = useAuthStore((s) => s.clearUser);

  return useMutation<void, Error, void>({
    mutationFn: async () => {
      await api.post("/auth/logout");
    },
    onSuccess() {
      clearUser();
      qc.removeQueries({ queryKey: ["currentUser"] });
    },
  });
}

export default useSignOutMutation;
