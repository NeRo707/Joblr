import api from "@/lib/axios";
import { useQuery } from "@tanstack/react-query";

// src/hooks/query/useStatsQuery.ts
export function useStatsQuery() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const res = await api.get("/stats");
      return res.data;
    },
  });
}
