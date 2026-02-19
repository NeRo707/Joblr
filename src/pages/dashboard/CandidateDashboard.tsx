import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import useMyApplicationsQuery from "@/hooks/query/users/applications/useMyApplicationsQuery";
import { Skeleton } from "@/components/ui/skeleton";

export default function CandidateDashboard() {
  const { data: apps, isLoading, isError } = useMyApplicationsQuery();

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <Skeleton className="h-6 w-48 mb-4" />
        <Skeleton className="h-40" />
      </div>
    );
  }

  if (isError) {
    return <div className="text-red-600">Failed to load applications.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>My Applications</CardTitle>
        </CardHeader>
        <CardContent>
          {apps?.length === 0 ? (
            <p className="text-muted-foreground">No applications yet.</p>
          ) : (
            <ul className="space-y-3">
              {apps?.map((a) => (
                <li key={a.id} className="p-3 border rounded">
                  <div className="flex justify-between">
                    <div>
                      <div className="font-medium">Job ID: {a.jobId}</div>
                      <div className="text-sm text-muted-foreground">
                        Status: {a.status}
                      </div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {new Date(a.createdAt).toLocaleDateString()}
                    </div>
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
