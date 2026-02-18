import { Button } from "@/components/ui/button";
import { Link } from "react-router";

export default function HomePage() {
  return (
    <div className="container mx-auto max-w-3xl space-y-8 p-8">
      <h1 className="text-3xl font-bold">Home</h1>
      <div className="space-y-4">
        <p className="text-lg text-muted-foreground">
          Welcome to the Home Page! This is a modern React app styled with{" "}
          <span className="font-semibold">shadcn/ui</span> components.
        </p>
        <div className="rounded-lg border p-6 bg-card shadow-sm">
          <h2 className="text-xl font-semibold mb-2">Get Started</h2>
          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
            <li>Explore the navigation links above.</li>
            <li>Check out the About page for more info.</li>
          </ul>
        </div>
      </div>
      <div className="flex gap-4">
        <Button asChild>
          <Link to="/about">Go to About</Link>
        </Button>
      </div>
    </div>
  );
}
