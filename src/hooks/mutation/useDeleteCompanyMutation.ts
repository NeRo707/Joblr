import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export function useDeleteCompanyMutation(companyId?: number) {
  const qc = useQueryClient();
  return useMutation<void, Error, void>({
    mutationFn: async () => {
      if (!companyId) throw new Error("companyId is required");
      await api.delete(`/companies/${companyId}`);
    },
    onSuccess() {
      qc.invalidateQueries({ queryKey: ["company", companyId] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useDeleteCompanyMutation;
