import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";

type Payload = { title: string; description?: string };

const updateJob = async (id: number, payload: Payload) => {
  const res = await api.patch(`/tasks/${id}`, payload);
  return res.data;
};

export function useUpdateJobMutation(id: number, onSuccess?: () => void) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: Payload) => updateJob(id, payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      onSuccess?.();
    },
    onError: (err) => {
      console.error("Update job failed:", err);
    },
  });
}

export default useUpdateJobMutation;
