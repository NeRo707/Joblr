import { api } from "@/lib/axios";
import { queryClient } from "@/lib/queryClient";
import type { User } from "@/lib/schemas";
import { useMutation } from "@tanstack/react-query";

type Payload = { name: string; email: string; password?: string };

const updateUser = async (id: number, payload: Payload) => {
  const res = await api.patch(`/users/${id}`, payload);
  return res.data as User;
};

export function useUpdateUserMutation(id: number, onSuccess?: () => void) {
  return useMutation({
    mutationFn: (payload: Payload) => updateUser(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["currentUser"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onSuccess?.();
    },
    onError: (err) => {
      console.error("Update user failed:", err);
    },
  });
}

export default useUpdateUserMutation;
