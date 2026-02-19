import { useQuery } from "@tanstack/react-query";
import type { User } from "@/lib/schemas";
import { api } from "@/lib/axios";

export function useCurrentUserQuery() {
  return useQuery<User | null, Error>({
    queryKey: ["currentUser"],
    queryFn: async () => {
      const resp = await api.get("/users/me");
      return resp.data ?? null;
    },
  });
}

export default useCurrentUserQuery;
