import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useJobApplicationsQuery from "@/hooks/query/jobs/useJobApplicationsQuery";
import { Skeleton } from "@/components/ui/skeleton";
import { useMyJobsQuery } from "@/hooks/query/company/jobs/useMyJobsQuery";

export default function EmployerDashboard() {
  const { data: jobs, isLoading, isError } = useMyJobsQuery();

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
