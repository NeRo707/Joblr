import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useUpdateApplicationStatusMutation(applicationId?: number) {
  const qc = useQueryClient();
  return useMutation<void, Error, { status: string }>({
    mutationFn: async (payload: { status: string }) => {
      if (!applicationId) throw new Error("applicationId is required");
      await api.patch(`/applications/${applicationId}/status`, payload);
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["myApplications"] });
      qc.invalidateQueries({ queryKey: ["jobApplications"] });
    },
  });
}

export default useUpdateApplicationStatusMutation;
