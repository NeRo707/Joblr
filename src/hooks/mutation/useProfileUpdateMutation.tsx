// hooks/useProfileUpdate.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useUserStore } from "@/stores/useUserStore";
import { api } from "@/lib/axios";
import { toast } from "sonner";
import type { User } from "@/lib/schemas";

interface UpdateProfileData {
  name: string;
  email: string;
}

export const useProfileUpdateMutation = () => {
  const setUser = useUserStore((s) => s.setUser);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      const response = await api.patch("/users/profile", data);
      // backend returns the updated user object directly (not wrapped)
      return response.data;
    },
    onSuccess: (updatedUser: User) => {
      if (!updatedUser) {
        // fall back to invalidating the user query to re-fetch from server
        queryClient.invalidateQueries({ queryKey: ["user"] });
        toast.success("Profile updated — refresh to see changes");
        return;
      }

      // update local store + react-query cache
      setUser(updatedUser);
      queryClient.setQueryData(["user", updatedUser.id], updatedUser);
      toast.success("Profile updated successfully");
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to update profile");
    },
  });
};
