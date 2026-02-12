import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-3xl font-bold">About</h1>

      <Card>
        <CardHeader>
          <CardTitle>Tech Stack</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="list-disc space-y-1 pl-5">
            <li>React 19 + TypeScript</li>
            <li>Vite</li>
            <li>Zustand — global state management</li>
            <li>React Query — server state / data fetching</li>
            <li>React Router — client-side routing</li>
            <li>Zod — runtime schema validation</li>
            <li>ShadCN UI + Tailwind CSS — components &amp; styling</li>
          </ul>
        </CardContent>
      </Card>

      <Button asChild variant="outline">
        <Link to="/">Back to Home</Link>
      </Button>
    </div>
  );
}
