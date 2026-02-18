import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { Job } from "@/hooks/query/useJobsQuery";

export function useAddJobQuery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { title: string; description: string }) => {
      const res = await api.post("/tasks", payload);
      return res.data as Job;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useAddJobQuery;
