import { useParams, Link } from "react-router";
import useJobApplicationsQuery from "@/hooks/query/jobs/useJobApplicationsQuery";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

import { ArrowLeft, MapPin, ExternalLink, FileText } from "lucide-react";
import { ApplicantActions } from "./_components/ApplicationActionts";
import type { Application } from "@/lib/schemas";

type ApplicationStatus = "PENDING" | "REVIEWED" | "ACCEPTED" | "REJECTED";

const STATUS_BADGE: Record<
  ApplicationStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  PENDING: "secondary",
  REVIEWED: "outline",
  ACCEPTED: "default",
  REJECTED: "destructive",
};

export default function JobApplicantsPage() {
  const { jobId } = useParams<{ jobId: string }>();
  const id = Number(jobId);

  const { data, isLoading, isError } = useJobApplicationsQuery(id);

  const apps = ((data as { apps: Application[] })?.apps ?? []) as Application[];

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto p-4 space-y-4">
        <Skeleton className="h-6 w-32" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-40 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="max-w-3xl mx-auto p-4 text-destructive">
        Failed to load applicants.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4 space-y-4">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" asChild>
          <Link to="/dashboard/employer">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </Button>
        <div>
          <h1 className="text-xl font-semibold">Applicants</h1>
          <p className="text-sm text-muted-foreground">{apps.length} total</p>
        </div>
      </div>

      {apps.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No applicants yet for this job.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {apps.map((app) => {
            const user = app.user;
            const profile = user?.profile;
            const initials = user?.name
              ?.split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase();

            return (
              <Card key={app.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-base">
                          {user?.name}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">
                          {user?.email}
                        </p>
                      </div>
                    </div>
                    <Badge
                      variant={
                        STATUS_BADGE[app.status as ApplicationStatus] ??
                        "secondary"
                      }
                    >
                      {app.status}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {profile && (
                    <div className="space-y-2">
                      {profile.location && (
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          {profile.location}
                        </p>
                      )}
                      {profile.bio && <p className="text-sm">{profile.bio}</p>}
                      {profile.skills && profile.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {profile.skills.map((skill) => (
                            <Badge
                              key={skill}
                              variant="outline"
                              className="text-xs"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      )}
                      {profile.resumeUrl && (
                        <a
                          href={profile.resumeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="text-sm text-primary flex items-center gap-1 hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          View resume
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}

                  {app.coverNote && (
                    <>
                      <Separator />
                      <div>
                        <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wide">
                          Cover note
                        </p>
                        <p className="text-sm">{app.coverNote}</p>
                      </div>
                    </>
                  )}

                  {app.status !== "ACCEPTED" && app.status !== "REJECTED" && (
                    <>
                      <Separator />
                      <ApplicantActions app={app} />
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
