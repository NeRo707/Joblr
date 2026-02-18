import { api } from "@/lib/axios";
import { queryClient } from "@/lib/queryClient";
import { useMutation } from "@tanstack/react-query";

const deleteUser = async (id: number) => {
  const response = await api.delete(`/users/${id}`);
  return response.data.user;
};

export function useDeleteUserMutation(id: number, onSuccess?: () => void) {
  return useMutation({
    mutationFn: () => deleteUser(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] }); // Invalidate users list to refresh data after deletion
      onSuccess?.();
    },
    onError: (error) => {
      console.error("Delete user failed:", error);
      // Don't navigate on error - let the user try again
    },
  });
}
