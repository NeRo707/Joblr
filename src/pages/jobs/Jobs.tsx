import { useJobsQuery } from "@/hooks/query/jobs/useJobsQuery";
import { useSearchParams } from "react-router";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertCircle, Briefcase, X } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import JobsList from "./_components/JobsList";
import _Pagination from "./_components/_Pagination";
import { Link } from "react-router";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useDebounce } from "@/hooks/useDebounce";
import type { JobFilters } from "@/lib/schemas";
import { Badge } from "@/components/ui/badge";
import { useJobTagsQuery } from "@/hooks/query/jobs/useJobsTagsQuery";

function JobsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(
    () => searchParams.get("search") ?? "",
  );
  const [locationInput, setLocationInput] = useState(
    () => searchParams.get("location") ?? "",
  );

  const [selectedTags, setSelectedTags] = useState<string[]>(
    () => searchParams.get("tags")?.split(",").filter(Boolean) ?? [],
  );

  const { data: availableTags = [] } = useJobTagsQuery();

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  const debouncedSearch = useDebounce(searchInput);
  const debouncedLocation = useDebounce(locationInput);

  const filters = {
    search: searchParams.get("search") ?? undefined,
    type: searchParams.get("type") ?? undefined,
    tags: searchParams.get("tags") ?? undefined,
    location: searchParams.get("location") ?? undefined,
    page: Number(searchParams.get("page") ?? 1),
  } as JobFilters;

  const { data, isLoading, error } = useJobsQuery(filters);
  const jobs = data?.jobs ?? [];
  const meta = data?.meta;

  const setPage = (page: number) => {
    const next = new URLSearchParams(Array.from(searchParams.entries()));
    next.set("page", String(page));
    setSearchParams(next);
  };

  useEffect(() => {
    const next = new URLSearchParams(Array.from(searchParams.entries()));

    if (debouncedSearch) next.set("search", debouncedSearch);
    else next.delete("search");

    if (debouncedLocation) next.set("location", debouncedLocation);
    else next.delete("location");

    if (selectedTags.length) next.set("tags", selectedTags.join(","));
    else next.delete("tags");

    setSearchParams(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, debouncedLocation, selectedTags]);

  if (isLoading) return JobsPageSkeleton();

  if (error) return JobsPageError();

  return (
    <div className="container mx-auto p-4">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Available Jobs</h1>
        <div className="flex gap-2 mb-2">
          <Input
            className="flex-1"
            placeholder="Search jobs..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
          />
          <Select
            value={searchParams.get("type") ?? "all"}
            onValueChange={(value) => {
              const next = new URLSearchParams(
                Array.from(searchParams.entries()),
              );
              if (value !== "all") next.set("type", value);
              else next.delete("type");
              setSearchParams(next);
            }}
          >
            <SelectTrigger className="w-40">
              <SelectValue placeholder="All types" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All types</SelectItem>
              <SelectItem value="full_time">Full-time</SelectItem>
              <SelectItem value="part_time">Part-time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
              <SelectItem value="internship">Internship</SelectItem>
              <SelectItem value="remote">Remote</SelectItem>
            </SelectContent>
          </Select>
          <Input
            placeholder="Location"
            className="w-40"
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
          />
        </div>
        <div className="flex flex-wrap gap-2 mb-2">
          {availableTags.map((tag: string) => {
            const active = selectedTags.includes(tag);
            return (
              <Badge
                key={tag}
                variant={active ? "default" : "outline"}
                className="cursor-pointer select-none"
                onClick={() => toggleTag(tag)}
              >
                {active && <X className="mr-1 h-3 w-3" />}
                {tag}
              </Badge>
            );
          })}
        </div>
        {meta && meta.totalPages > 1 && (
          <div className="mt-6">
            <_Pagination meta={meta} setPage={setPage} />
          </div>
        )}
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
      {meta && meta.totalPages > 1 && (
        <div className="mt-6">
          <_Pagination meta={meta} setPage={setPage} />
        </div>
      )}
    </div>
  );
}

export default JobsPage;

// --- Skeleton & Error Components ---

const JobsPageSkeleton = () => {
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
};

const JobsPageError = () => {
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
};
