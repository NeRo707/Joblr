import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { useState } from "react";
import JobsAdminAdd from "./add/Jobs.admin.add";
import { useJobsQuery } from "@/hooks/query/jobs/useJobsQuery";
import { useDeleteJobMutation } from "@/hooks/mutation/useDeleteJobMutation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";

const JobsAdmin = () => {
  const { data, isLoading, isError } = useJobsQuery();
  const jobs = data?.jobs ?? [];
  const deleteJob = useDeleteJobMutation();
  const [jobToDelete, setJobToDelete] = useState<{
    id: number;
    title: string;
  } | null>(null);

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Jobs Admin</h2>

      <div className="flex gap-4 mb-4">
        <Button asChild variant="outline">
          <Link to="/admin/dashboard">Back to Dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/admin/users">Manage Users</Link>
        </Button>
      </div>

      <JobsAdminAdd />

      <section>
        <h3 className="text-lg font-medium mb-2">Jobs</h3>
        {isLoading && <p>Loading jobs…</p>}
        {isError && <p className="text-red-500">Failed to load jobs.</p>}
        <ul className="space-y-3">
          {jobs?.map((j) => (
            <li key={j.id} className="p-3 border rounded grid grid-cols-2">
              <div>
                <div className="font-semibold">{j.title}</div>
                <div className="text-sm text-muted-foreground">
                  {j.description}
                </div>
              </div>
              <div className="justify-self-end gap-2 flex">
                <Button asChild variant="outline" size="sm">
                  <Link to={`/admin/jobs/${j.id}/edit`}>Edit</Link>
                </Button>

                <Button
                  size="sm"
                  variant="destructive"
                  className="cursor-pointer"
                  onClick={() => setJobToDelete({ id: j.id, title: j.title })}
                >
                  Delete
                </Button>
              </div>
            </li>
          ))}
        </ul>

        <Dialog
          open={!!jobToDelete}
          onOpenChange={(open) => {
            if (!open) setJobToDelete(null);
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete job</DialogTitle>
              <DialogDescription>
                Are you sure you want to delete
                <span className="font-medium"> {jobToDelete?.title}</span>? This
                action cannot be undone.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 flex gap-2 justify-end">
              <Button
                variant="outline"
                className="cursor-pointer"
                onClick={() => setJobToDelete(null)}
              >
                Cancel
              </Button>
              <Button
                variant="destructive"
                className="cursor-pointer"
                onClick={() =>
                  deleteJob.mutate(
                    { id: String(jobToDelete?.id ?? "") },
                    {
                      onSuccess: () => setJobToDelete(null),
                    },
                  )
                }
                disabled={deleteJob.isPending}
              >
                {deleteJob.isPending ? "Deleting..." : "Delete"}
              </Button>
            </div>

            <DialogClose />
          </DialogContent>
        </Dialog>
      </section>
    </div>
  );
};

export default JobsAdmin;
