import { useQuery } from "@tanstack/react-query";
import type { Application } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useJobApplicationsQuery(jobId?: number | string | null) {
  return useQuery<{ apps: Application[] } | [], Error>({
    queryKey: ["jobApplications", jobId],
    queryFn: async () => {
      if (!jobId) return [];
      const resp = await api.get(`/jobs/${jobId}/applications`);

      return resp.data ?? { apps: [] };
    },
    enabled: !!jobId,
  });
}

export default useJobApplicationsQuery;
