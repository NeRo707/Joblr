import { useParams } from "react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
} from "lucide-react";
import { useJobQuery } from "@/hooks/query/jobs/useJobQuery";
import { useApplicationStore } from "@/stores/useApplicationStore";
import { useApplyJobMutation } from "@/hooks/mutation/useApplyJobMutation";
import { useEffect } from "react";
import useMyApplicationsQuery from "@/hooks/query/users/applications/useMyApplicationsQuery";
import { queryClient } from "@/lib/queryClient";
import { useAuthStore } from "@/stores/useAuthStore";

export default function JobPage() {
  const { id } = useParams<{ id: string }>();
  const { data: job, isLoading, isError, error } = useJobQuery(id);
  const { data: apps } = useMyApplicationsQuery();
  const userRole = useAuthStore((s) => s.user?.role);

  const markApplied = useApplicationStore((s) => s.markApplied);
  const applyMutation = useApplyJobMutation();
  const applied = useApplicationStore((s) => s.hasApplied(Number(id)));

  useEffect(() => {
    apps?.forEach((a) => markApplied(a.jobId));
  }, [apps, markApplied]);

  const apply = (jobId: number) => {
    applyMutation.mutate(
      { jobId, payload: {} },
      {
        onSuccess: () => {
          markApplied(jobId);
          queryClient.invalidateQueries({ queryKey: ["myApplications"] });
        },
      },
    );
  };

  if (isLoading) {
    return (
      <PageShell>
        <div className="space-y-3">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-8 w-72" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Separator />
        <div className="space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
          <Skeleton className="h-4 w-4/6" />
        </div>
        <Skeleton className="h-10 w-28" />
      </PageShell>
    );
  }

  if (isError || !job) {
    console.log("Error loading job:", isError, error);
    return (
      <PageShell>
        <div className="flex items-center gap-2 text-destructive text-sm">
          <AlertCircle className="h-4 w-4" />
          Could not load this job posting.
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell>
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <Badge variant={job.completed ? "secondary" : "default"}>
            {job.completed ? "Closed" : "Open"}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {job.createdAt
              ? new Date(job.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              : "Unknown date"}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">{job.title}</h1>

        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <Building2 className="h-3.5 w-3.5" />
            {job.user?.name}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            Remote
          </span>
        </div>
      </div>

      <Separator />

      {/* Description */}
      <section className="space-y-2">
        <h2 className="text-sm font-semibold">About the role</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {job.description}
        </p>
      </section>

      <Separator />

      {/* Apply */}
      <Button
        size="lg"
        disabled={
          applied ||
          job.completed ||
          ["ADMIN", "EMPLOYER"].includes(userRole ?? "")
        }
        variant={applied ? "secondary" : "default"}
        onClick={() => apply(job.id)}
        className="w-full sm:w-auto"
      >
        {applied ? (
          <>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Applied
          </>
        ) : job.completed ? (
          "Applications Closed"
        ) : userRole === "ADMIN" ? (
          <>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Not Available
          </>
        ) : (
          "Apply Now"
        )}
      </Button>
    </PageShell>
  );
}

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="container max-w-2xl mx-auto px-4 py-10 space-y-6">
      {children}
    </div>
  );
}
