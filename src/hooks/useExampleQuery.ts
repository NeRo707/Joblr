import { useQuery } from "@tanstack/react-query";
import { z } from "zod";

// ── Zod schema for runtime validation ───────────────────────────
const PostSchema = z.object({
  id: z.number(),
  title: z.string(),
  body: z.string(),
  userId: z.number(),
});

export type Post = z.infer<typeof PostSchema>;

const PostsArraySchema = z.array(PostSchema);

// ── Fetcher ─────────────────────────────────────────────────────
async function fetchPosts(): Promise<Post[]> {
  const res = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=5",
  );
  if (!res.ok) throw new Error("Failed to fetch posts");
  const data: unknown = await res.json();
  return PostsArraySchema.parse(data); // validate at runtime with Zod
}

// ── React Query hook ────────────────────────────────────────────
export function usePosts() {
  return useQuery({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });
}
