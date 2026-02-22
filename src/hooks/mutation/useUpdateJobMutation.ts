import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Job } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useUpdateJobMutation(jobId?: number, onSuccessCb?: () => void) {
  const qc = useQueryClient();
  return useMutation<Job, Error, Partial<Job>>({
    mutationFn: async (payload: Partial<Job>) => {
      if (!jobId) throw new Error("jobId is required");
      const resp = await api.patch(`/jobs/${jobId}`, payload);
      return resp.data?.data;
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["job", jobId] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
      onSuccessCb?.();
    },
  });
}

export default useUpdateJobMutation;
