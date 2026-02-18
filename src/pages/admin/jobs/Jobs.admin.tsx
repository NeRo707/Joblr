import React, { useState } from "react";
import { useJobsQuery } from "@/hooks/query/useJobsQuery";
import { useAddJobQuery } from "@/hooks/query/useAddJobQuery";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

const JobsAdmin = () => {
  const { data: jobs, isLoading: jobsLoading, isError } = useJobsQuery();
  const addJob = useAddJobQuery();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await addJob.mutateAsync({ title, description });
    setTitle("");
    setDescription("");
  };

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
      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
        <div>
          <label className="block text-sm text-muted-foreground">Title</label>
          <input
            className="w-full border rounded px-2 py-1"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm text-muted-foreground">
            Description
          </label>
          <textarea
            className="w-full border rounded px-2 py-1"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <Button type="submit" variant="default" disabled={addJob.isPending}>
          {addJob.isPending ? "Adding…" : "Add Job"}
        </Button>
      </form>

      <section>
        <h3 className="text-lg font-medium mb-2">Jobs</h3>
        {jobsLoading && <p>Loading jobs…</p>}
        {isError && <p className="text-red-500">Failed to load jobs.</p>}
        <ul className="space-y-3">
          {jobs?.map((j) => (
            <li key={j.id} className="p-3 border rounded">
              <div className="font-semibold">{j.title}</div>
              <div className="text-sm text-muted-foreground">
                {j.description}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default JobsAdmin;
