import { useQuery } from "@tanstack/react-query";
import { z } from "zod";
import { api } from "@/lib/axios";

// Zod schema for runtime validation─
const UserSchema = z.object({
  id: z.number(),
  name: z.string(),
  email: z.string().email(),
});

const JobsSchema = z.object({
  id: z.number(),
  userId: z.number(),
  title: z.string(),
  description: z.string(),
  completed: z.boolean(),
  createdAt: z.string(),
  user: UserSchema,
});

export type Job = z.infer<typeof JobsSchema>;
export type User = z.infer<typeof UserSchema>;

const JobsArraySchema = z.array(JobsSchema);

// Fetcher
async function fetchJobs(): Promise<Job[]> {
  const response = await api.get("/tasks");
  return JobsArraySchema.parse(response.data);
}

// React Query hook
export function useJobsQuery() {
  return useQuery({
    queryKey: ["jobs"],
    queryFn: fetchJobs,
  });
}
