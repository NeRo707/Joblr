import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router";
import { ArrowRight, Briefcase, Building2, Users, Zap } from "lucide-react";
import { useStatsQuery } from "@/hooks/query/useStatsQuery";
import { Skeleton } from "@/components/ui/skeleton";

const FEATURES = [
  {
    icon: Zap,
    title: "Apply in seconds",
    description:
      "No cover letter required. One click and you're in the pipeline.",
  },
  {
    icon: Building2,
    title: "Top companies",
    description: "From early-stage startups to established tech companies.",
  },
  {
    icon: Users,
    title: "Role-matched jobs",
    description: "Jobs filtered to your skills, location, and preferred type.",
  },
];

export default function HomePage() {
  const { data: stats, isLoading } = useStatsQuery();

  const STATS = [
    { label: "Open Positions", value: stats?.openJobs ?? "—" },
    { label: "Companies Hiring", value: stats?.companies ?? "—" },
    { label: "Candidates Placed", value: stats?.applications ?? "—" },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="container mx-auto px-4 py-24 text-center max-w-4xl">
        <Badge variant="secondary" className="mb-6">
          🚀 New jobs added daily
        </Badge>
        <h1 className="text-5xl font-bold tracking-tight mb-6 leading-tight">
          Find your next role.
          <br />
          <span className="text-muted-foreground">Without the noise.</span>
        </h1>
        <p className="text-lg text-muted-foreground mb-10 max-w-xl mx-auto">
          Browse hundreds of vetted positions across engineering, design, and
          product. Apply directly — no recruiters, no spam.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Button size="lg" asChild>
            <Link to="/jobs">
              Browse Jobs <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/register">Post a Job</Link>
          </Button>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y bg-muted/30">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="grid grid-cols-3 gap-8 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                {isLoading ? (
                  <Skeleton className="h-8 w-24 mx-auto mb-1" />
                ) : (
                  <p className="text-3xl font-bold">{s.value}</p>
                )}
                <p className="text-sm text-muted-foreground mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-24 max-w-4xl">
        <h2 className="text-2xl font-bold text-center mb-12">Why use us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="flex flex-col items-start gap-3 p-6 rounded-xl border bg-card"
            >
              <div className="p-2 rounded-lg bg-primary/10">
                <f.icon className="h-5 w-5 text-primary" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t bg-muted/30">
        <div className="container mx-auto px-4 py-20 max-w-2xl text-center">
          <Briefcase className="h-10 w-10 mx-auto text-muted-foreground mb-4" />
          <h2 className="text-2xl font-bold mb-3">Ready to get hired?</h2>
          <p className="text-muted-foreground mb-8">
            Create a free account and start applying to jobs that match your
            skills.
          </p>
          <Button size="lg" asChild>
            <Link to="/register">
              Get started free <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
