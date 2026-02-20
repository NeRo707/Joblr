import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useJobApplicationsQuery from "@/hooks/query/jobs/useJobApplicationsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyJobsQuery } from "@/hooks/query/company/jobs/useMyJobsQuery";
import { Separator } from "@/components/ui/separator";
import { useAuthStore } from "@/stores/useAuthStore";
import { Building2, Globe, MapPin } from "lucide-react";
import type { Company } from "@/lib/schemas";

export default function EmployerDashboard() {
  const { data, isLoading, isError } = useMyJobsQuery();
  const { user } = useAuthStore();
  const jobs = data ?? [];
  const company = user?.company as Company;

  console.log("Company:", user?.company);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <Skeleton className="h-6 w-48 mb-4" />
        <Skeleton className="h-40" />
      </div>
    );
  }

  if (isError) {
    return <div className="text-red-600">Failed to load jobs.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Company Details</CardTitle>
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
      <Separator />
      <Card>
        <CardHeader>
          <CardTitle>My Jobs</CardTitle>
        </CardHeader>
        <CardContent>
          {jobs?.length === 0 ? (
            <p className="text-muted-foreground">You have no posted jobs.</p>
          ) : (
            <ul className="space-y-3">
              {jobs?.map((j) => (
                <li key={j.id} className="p-3 border rounded">
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{j.title}</div>
                      <div className="text-sm text-muted-foreground">
                        {j.type} • {j.location}
                      </div>
                    </div>
                    <JobApplicantCount jobId={j.id} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function JobApplicantCount({ jobId }: { jobId: number }) {
  const { data: apps } = useJobApplicationsQuery(jobId);
  const count = apps?.length ?? 0;
  return (
    <div className="text-sm text-muted-foreground">Applicants: {count}</div>
  );
}
