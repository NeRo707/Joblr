import { useQuery } from "@tanstack/react-query";
import type { Application } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useMyApplicationsQuery() {
  return useQuery<Application[] | [], Error>({
    queryKey: ["myApplications"],
    queryFn: async () => {
      const resp = await api.get(`/applications/me`);
      return resp.data.apps ?? [];
    },
  });
}

export default useMyApplicationsQuery;
