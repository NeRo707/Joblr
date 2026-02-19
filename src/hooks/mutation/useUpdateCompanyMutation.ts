import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Company } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useUpdateCompanyMutation(companyId?: number) {
  const qc = useQueryClient();
  return useMutation<Company, Error, Partial<Company>>({
    mutationFn: async (payload: Partial<Company>) => {
      if (!companyId) throw new Error("companyId is required");
      const resp = await api.patch(`/companies/${companyId}`, payload);
      return resp.data?.data;
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useUpdateCompanyMutation;
