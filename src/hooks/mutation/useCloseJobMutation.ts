import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useCloseJobMutation(jobId?: number) {
  const qc = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!jobId) throw new Error("jobId is required");
      await api.patch(`/jobs/${jobId}/close`);
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["job", jobId] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useCloseJobMutation;
