import { useParams } from "react-router";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  Banknote,
  Building2,
  CheckCircle2,
  Clock,
  MapPin,
  Tag,
} from "lucide-react";
import { useJobQuery } from "@/hooks/query/jobs/useJobQuery";
import { useApplicationStore } from "@/stores/useApplicationStore";
import { useApplyJobMutation } from "@/hooks/mutation/useApplyJobMutation";
import { useEffect } from "react";
import useMyApplicationsQuery from "@/hooks/query/users/applications/useMyApplicationsQuery";
import { queryClient } from "@/lib/queryClient";
import { useAuthStore } from "@/stores/useAuthStore";

const JOB_TYPE_LABEL: Record<string, string> = {
  FULL_TIME: "Full-time",
  PART_TIME: "Part-time",
  CONTRACT: "Contract",
  INTERNSHIP: "Internship",
  REMOTE: "Remote",
};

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

  const isRestricted = ["ADMIN", "EMPLOYER"].includes(userRole ?? "");

  return (
    <PageShell>
      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant={job.closed ? "secondary" : "default"}>
            {job.closed ? "Closed" : "Open"}
          </Badge>
          {job.type && (
            <Badge variant="outline">
              {JOB_TYPE_LABEL[job.type] ?? job.type}
            </Badge>
          )}
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {new Date(job.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>

        <h1 className="text-2xl font-bold tracking-tight">{job.title}</h1>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {job.company && (
            <span className="flex items-center gap-1">
              <Building2 className="h-3.5 w-3.5" />
              {job.company.name}
            </span>
          )}
          {job.location && (
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {job.location}
            </span>
          )}
          {job.salary && (
            <span className="flex items-center gap-1">
              <Banknote className="h-3.5 w-3.5" />
              {job.salary}
            </span>
          )}
        </div>

        {job.tags && job.tags.length > 0 && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <Tag className="h-3.5 w-3.5 text-muted-foreground" />
            {job.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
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
        disabled={applied || job.closed || isRestricted}
        variant={applied ? "secondary" : "default"}
        onClick={() => apply(job.id)}
        className="w-full sm:w-auto"
      >
        {applied ? (
          <>
            <CheckCircle2 className="mr-2 h-4 w-4" />
            Applied
          </>
        ) : job.closed ? (
          "Applications Closed"
        ) : isRestricted ? (
          "Not Available"
        ) : (
          "Apply Now"
        )}
      </Button>
    </PageShell>
  );
}

function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="container max-w-2xl mx-auto px-4 py-10 space-y-6">
      {children}
    </div>
  );
}
