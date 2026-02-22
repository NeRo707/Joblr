import { useQuery } from "@tanstack/react-query";
import type { Company } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useCompanyQuery(id?: string | number | null) {
  return useQuery<Company | null, Error>({
    queryKey: ["company", id],
    queryFn: async () => {
      if (!id) return null;
      const resp = await api.get(`/companies/${id}`);
      return resp.data ?? null;
    },
    enabled: !!id,
  });
}

export default useCompanyQuery;
