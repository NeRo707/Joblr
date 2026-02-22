import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ApplyJobInput } from "@/lib/schemas";
import { useApplicationStore } from "@/stores/useApplicationStore";
import { api } from "@/lib/axios";

export function useApplyJobMutation() {
  const qc = useQueryClient();
  const markApplied = useApplicationStore((s) => s.markApplied);

  return useMutation<void, Error, { jobId: number; payload?: ApplyJobInput }>({
    mutationFn: async ({
      jobId,
      payload,
    }: {
      jobId: number;
      payload?: ApplyJobInput;
    }) => {
      await api.post(`/jobs/${jobId}/apply`, payload ?? {});
    },
    onSuccess(_data, vars: { jobId: number }) {
      markApplied(vars.jobId);
      qc.invalidateQueries({ queryKey: ["job", vars.jobId] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useApplyJobMutation;
