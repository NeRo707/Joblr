import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "react-router";
import useUpdateJobMutation from "@/hooks/mutation/useUpdateJobMutation";
import { useJobsQuery } from "@/hooks/query/jobs/useJobsQuery";

type FormValues = { title: string; description?: string };

const JobsAdminEdit = () => {
  const params = useParams();
  const id = Number(params.id);
  const navigate = useNavigate();

  const { data: { jobs } = { jobs: [] } } = useJobsQuery();
  const job = jobs?.find((j) => j.id === id) ?? null;

  const updateJob = useUpdateJobMutation(id, () => navigate("/admin/jobs"));

  const { register, handleSubmit, reset } = useForm<FormValues>({
    defaultValues: { title: "", description: "" },
  });

  useEffect(() => {
    if (job) reset({ title: job.title, description: job.description ?? "" });
  }, [job, reset]);

  if (!id) return <div className="p-4">Invalid job id</div>;
  if (!job) return <div className="p-4">Loading job…</div>;

  const onSubmit = async (data: FormValues) => {
    await updateJob.mutateAsync({
      title: data.title,
      description: data.description,
    });
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Edit Job</h2>

      <div className="flex gap-4 mb-4">
        <Button asChild variant="outline">
          <Link to="/admin/dashboard">Back to Dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/admin/jobs">Manage Jobs</Link>
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm text-muted-foreground">Title</label>
          <input
            className="w-full border rounded px-2 py-1"
            {...register("title", { required: true })}
          />
        </div>

        <div>
          <label className="block text-sm text-muted-foreground">
            Description
          </label>
          <textarea
            className="w-full border rounded px-2 py-1"
            {...register("description")}
          />
        </div>

        {updateJob.isError && (
          <p className="text-sm text-red-500">
            Failed to update job. Please try again.
          </p>
        )}

        <Button type="submit" disabled={updateJob.isPending}>
          {updateJob.isPending ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
};

export default JobsAdminEdit;
