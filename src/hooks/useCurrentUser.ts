import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import { useUserStore } from "@/stores/useUserStore";
import type { User } from "@/lib/schemas";

export function useCurrentUser(id?: string | null) {
  const initial = useUserStore.getState().user as User | null;

  return useQuery<User | null>({
    queryKey: ["user", id],
    queryFn: async () => {
      const res = await api.get(`/users/${id}`);
      console.log("useCurrentUser - fetched user data:", res.data);
      return res.data as User;
    },
    enabled: !!id,
    initialData: id ? initial : null,
  });
}
