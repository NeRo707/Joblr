import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Profile, ProfileUpdateInput } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useProfileUpdateMutation() {
  const qc = useQueryClient();

  return useMutation<Profile, Error, ProfileUpdateInput>({
    mutationFn: async (input: ProfileUpdateInput) => {
      const resp = await api.patch(`/users/me/profile`, input);
      return resp.data?.data;
    },
    onSuccess(data) {
      // refresh current user
      console.log("Profile updated successfully:", data);
      qc.invalidateQueries({ queryKey: ["currentUser"] });
    },
  });
}

export default useProfileUpdateMutation;
