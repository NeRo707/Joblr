import { useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@/lib/axios";

export function useDeleteJobQuery() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: { id: string }) => {
      const res = await api.delete(`/tasks/${payload.id}`);
      // backend returns a message object; we only need to invalidate cache
      return res.data as { message?: string };
    },
    onSuccess: async () => {
      // Invalidate then explicitly refetch to ensure UI refreshes immediately
      qc.invalidateQueries({ queryKey: ["jobs"] });
      try {
        await qc.refetchQueries({ queryKey: ["jobs"], exact: true });
      } catch (err) {
        // swallow — invalidation already queued
        console.error("Refetch jobs failed after delete:", err);
      }
    },
  });
}

export default useDeleteJobQuery;
