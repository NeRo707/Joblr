import { useJobsQuery } from "@/hooks/query/jobs/useJobsQuery";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Briefcase } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import JobsList from "./_components/JobsList";
import { Link } from "react-router";

function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") ?? "",
  );

  const filters = {
    search: searchParams.get("search") ?? undefined,
    type: searchParams.get("type") ?? undefined,
    location: searchParams.get("location") ?? undefined,
  } as const;

  const { data, isLoading, error } = useJobsQuery(filters);
  const jobs = data?.jobs ?? [];

  // debounce search -> update query params
  useEffect(() => {
    const t = setTimeout(() => {
      const next = new URLSearchParams(Array.from(searchParams.entries()));
      if (searchInput) next.set("search", searchInput);
      else next.delete("search");
      setSearchParams(next);
    }, 400);
    return () => clearTimeout(t);
  }, [searchInput, setSearchParams, searchParams]);

  if (isLoading) {
    return (
      <div className="container mx-auto p-4 space-y-4">
        <div className="mb-8">
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-64" />
        </div>
        {[1, 2, 3].map((i) => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-20 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto p-4">
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>
            Failed to load jobs. Please try again later.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Available Jobs</h1>
        <div className="flex gap-2 mb-2">
          <input
            className="border rounded px-2 py-1 flex-1"
            placeholder="Search jobs..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <select
            value={searchParams.get("type") ?? ""}
            onChange={(e) => {
              const next = new URLSearchParams(
                Array.from(searchParams.entries()),
              );
              if (e.target.value) next.set("type", e.target.value);
              else next.delete("type");
              setSearchParams(next);
            }}
            className="border rounded px-2 py-1"
          >
            <option value="">All types</option>
            <option value="full_time">Full-time</option>
            <option value="part_time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
            <option value="remote">Remote</option>
          </select>
          <input
            placeholder="Location"
            className="border rounded px-2 py-1"
            value={searchParams.get("location") ?? ""}
            onChange={(e) => {
              const next = new URLSearchParams(
                Array.from(searchParams.entries()),
              );
              if (e.target.value) next.set("location", e.target.value);
              else next.delete("location");
              setSearchParams(next);
            }}
          />
        </div>

        <p className="text-muted-foreground">
          {jobs?.length || 0} job{jobs?.length !== 1 ? "s" : ""} available
        </p>
      </div>

      {jobs && jobs.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">No jobs available</p>
            <p className="text-sm text-muted-foreground">
              Check back later for new opportunities
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {jobs?.map((job) => (
            <Link to={`/jobs/${job.id}`} key={job.id} className="block">
              <JobsList job={job} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default JobsPage;
