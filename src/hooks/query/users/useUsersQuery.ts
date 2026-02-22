import { useQuery } from "@tanstack/react-query";
import type { User } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useUsersQuery() {
  return useQuery<User[], Error>({
    queryKey: ["users"],
    queryFn: async () => {
      const res = await api.get(`/users`);
      return (res.data ?? []) as User[];
    },
  });
}

export default useUsersQuery;
