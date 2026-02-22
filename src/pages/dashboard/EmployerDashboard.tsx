import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useJobApplicationsQuery from "@/hooks/query/jobs/useJobApplicationsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyJobsQuery } from "@/hooks/query/company/jobs/useMyJobsQuery";
import { Separator } from "@/components/ui/separator";
import { Building2, Globe, MapPin, Pencil, Users } from "lucide-react";
import type { Company } from "@/lib/schemas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import EditCompanySheet from "./_components/EditCompanySheet";
import useCurrentUserQuery from "@/hooks/query/users/useCurrentUserQuery";

export default function EmployerDashboard() {
  const { data, isLoading, isError } = useMyJobsQuery();
  const { data: user } = useCurrentUserQuery();
  const [editOpen, setEditOpen] = useState(false);

  const jobs = data ?? [];
  const company = user?.company as Company | undefined;

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <Skeleton className="h-6 w-48 mb-4" />
        <Skeleton className="h-40" />
      </div>
    );
  }

  if (isError) {
    return <div className="text-destructive">Failed to load jobs.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      {/* Company card */}
      {company ? (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Company Details</CardTitle>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setEditOpen(true)}
            >
              <Pencil className="h-3.5 w-3.5 mr-1.5" />
              Edit
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-3">
              {company.logoUrl ? (
                <img
                  src={company.logoUrl}
                  alt={company.name}
                  className="h-12 w-12 rounded-lg object-cover"
                />
              ) : (
                <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center">
                  <Building2 className="h-6 w-6 text-muted-foreground" />
                </div>
              )}
              <div>
                <p className="font-semibold">{company.name}</p>
                {company.location && (
                  <p className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {company.location}
                  </p>
                )}
              </div>
            </div>
            {company.description && (
              <p className="text-sm text-muted-foreground">
                {company.description}
              </p>
            )}
            {company.website && (
              <a
                href={company.website}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-primary flex items-center gap-1 hover:underline"
              >
                <Globe className="h-3.5 w-3.5" />
                {company.website}
              </a>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="py-6">
            <Skeleton className="h-12 w-full" />
          </CardContent>
        </Card>
      )}

      <Separator />

      {/* Jobs list */}
      <Card>
        <CardHeader>
          <CardTitle>My Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          {jobs.length === 0 ? (
            <p className="text-muted-foreground">You have no posted jobs.</p>
          ) : (
            <ul className="space-y-3">
              {jobs.map((j) => (
                <li key={j.id} className="p-3 border rounded-lg">
                  <div className="flex justify-between items-start gap-2">
                    <div className="space-y-1">
                      <div className="font-medium">{j.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {j.type} • {j.location}
                      </div>
                      {(j.tags?.length ?? 0) > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {j.tags?.map((tag: string) => (
                            <Badge
                              key={tag}
                              variant="outline"
                              className="text-xs"
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <JobApplicantCount jobId={j.id} />
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/dashboard/jobs/${j.id}/applicants`}>
                          <Users className="h-3.5 w-3.5 mr-1.5" />
                          Review
                        </Link>
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Edit sheet */}
      {company && (
        <EditCompanySheet
          company={company}
          open={editOpen}
          onOpenChange={setEditOpen}
        />
      )}
    </div>
  );
}
function JobApplicantCount({ jobId }: { jobId: number }) {
  const { data: appsData } = useJobApplicationsQuery(jobId);
  const count = (appsData as { apps: unknown[] })?.apps?.length ?? 0;
  return (
    <span className="text-sm text-muted-foreground whitespace-nowrap">
      {count} applicant{count !== 1 ? "s" : ""}
    </span>
  );
}
