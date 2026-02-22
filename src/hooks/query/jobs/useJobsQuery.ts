import { useQuery } from "@tanstack/react-query";
import type { Job, JobFilters } from "@/lib/schemas";
import { api } from "@/lib/axios";

export type JobsResponse = {
  jobs: Job[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
};

export function useJobsQuery(filters?: JobFilters) {
  const key = ["jobs", filters || {}] as const;
  return useQuery<JobsResponse, Error>({
    queryKey: key,
    queryFn: async () => {
      const res = await api.get("/jobs", { params: filters });
      return res.data ?? null;
    },
  });
}

export default useJobsQuery;
