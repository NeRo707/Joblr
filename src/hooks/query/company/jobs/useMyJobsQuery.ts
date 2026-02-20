import api from "@/lib/axios";
import type { Job } from "@/lib/schemas";
import { useQuery } from "@tanstack/react-query";

async function fetchMyJobs(): Promise<Job[]> {
  const res = await api.get("/jobs/mine");
  return res.data.jobs;
}

export function useMyJobsQuery() {
  return useQuery<Job[], Error>({
    queryKey: ["jobs", "mine"],
    queryFn: fetchMyJobs,
  });
}
