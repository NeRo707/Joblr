import { useQuery } from "@tanstack/react-query";
import type { Job } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useJobQuery(id?: string | number | null) {
  return useQuery<Job | null, Error>({
    queryKey: ["job", id],
    queryFn: async () => {
      if (!id) return null;
      const resp = await api.get(`/jobs/${id}`);
      return resp.data.job ?? null;
    },
    enabled: Boolean(id),
  });
}

export default useJobQuery;
