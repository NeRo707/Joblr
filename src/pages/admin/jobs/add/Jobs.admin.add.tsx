import { Button } from "@/components/ui/button";
import React, { useState } from "react";
import { useAddJobQuery } from "@/hooks/query/jobs/useAddJobQuery";

const JobsAdminAdd = () => {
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
  );
};

export default JobsAdminAdd;
