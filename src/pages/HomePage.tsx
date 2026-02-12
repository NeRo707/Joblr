import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { useCounterStore } from "@/stores/useCounterStore";
import { usePosts } from "@/hooks/useExampleQuery";
import { Link } from "react-router";

export default function HomePage() {
  const { count, increment, decrement, reset } = useCounterStore();
  const { data: posts, isLoading, isError } = usePosts();

  return (
    <div className="container mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-3xl font-bold">Home</h1>

      {/* ── Zustand Counter ───────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle>Zustand Counter</CardTitle>
          <CardDescription>
            Global state managed by Zustand
          </CardDescription>
        </CardHeader>
        <CardContent className="flex items-center gap-4">
          <Button variant="outline" onClick={decrement}>
            -
          </Button>
          <span className="text-2xl font-semibold tabular-nums">{count}</span>
          <Button variant="outline" onClick={increment}>
            +
          </Button>
          <Button variant="ghost" onClick={reset}>
            Reset
          </Button>
        </CardContent>
      </Card>

      <Separator />

      {/* ── React Query + Zod ─────────────────────────────── */}
      <Card>
        <CardHeader>
          <CardTitle>React Query + Zod</CardTitle>
          <CardDescription>
            Data fetched from JSONPlaceholder &amp; validated with Zod
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {isLoading &&
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-6 w-full" />
            ))}
          {isError && (
            <p className="text-destructive">Failed to load posts.</p>
          )}
          {posts?.map((post) => (
            <div key={post.id} className="space-y-1">
              <p className="font-medium">{post.title}</p>
              <Badge variant="secondary">User {post.userId}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Separator />

      <div className="flex gap-4">
        <Button asChild>
          <Link to="/about">Go to About</Link>
        </Button>
      </div>
    </div>
  );
}
