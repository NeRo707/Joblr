import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

export function useJobTagsQuery() {
  return useQuery({
    queryKey: ["job-tags"],
    queryFn: async () => {
      const response = await api.get("/jobs/tags");
      return response.data;
    },
    staleTime: 1000 * 60 * 5,
  });
}
