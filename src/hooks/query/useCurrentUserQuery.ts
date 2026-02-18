import { useQuery } from "@tanstack/react-query";
import { api } from "@/lib/axios";
import type { User } from "@/lib/schemas";

export function useCurrentUserQuery(id?: string | null) {
  return useQuery<User | null>({
    queryKey: ["user", id],
    queryFn: async () => {
      const res = await api.get(`/users/profile`);
      console.log("useCurrentUser - fetched user data:", res.data);
      return res.data as User;
    },
  });
}
