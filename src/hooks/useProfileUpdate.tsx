// hooks/useProfileUpdate.ts
import { useMutation } from "@tanstack/react-query";
import { useUserStore } from "@/stores/useUserStore";
import { api } from "@/lib/axios";
import { toast } from "sonner";

interface UpdateProfileData {
  name: string;
  email: string;
}

export const useProfileUpdate = () => {
  const setUser = useUserStore((s) => s.setUser);

  return useMutation({
    mutationFn: async (data: UpdateProfileData) => {
      const response = await api.patch("/user/profile", data);
      return response.data.user;
    },
    onSuccess: (updatedUser) => {
      setUser(updatedUser);
      toast.success("Profile updated successfully");
    },
    onError: (error) => {
      toast.error(error?.message || "Failed to update profile");
    },
  });
};
