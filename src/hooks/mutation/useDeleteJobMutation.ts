import { api } from "@/lib/axios";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type Vars = { id: string | number };

export function useDeleteJobMutation() {
  const qc = useQueryClient();
  return useMutation<void, Error, Vars>({
    mutationFn: async ({ id }: Vars) => {
      await api.delete(`/jobs/${id}`);
    },
    onSuccess(_data, vars: Vars) {
      qc.invalidateQueries({ queryKey: ["job", vars.id] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

export default useDeleteJobMutation;
