import { useUsersQuery } from "@/hooks/query/useUsersQuery";
import { useUserStore } from "@/stores/useUserStore";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

const UsersAdmin = () => {
  const { data: users, isLoading, isError } = useUsersQuery();
  const current = useUserStore((s) => s.user);

  if (!current) return <div>Please log in.</div>;
  if (current.role !== "ADMIN") return <div>Access denied — admin only.</div>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex gap-4 mb-4">
        <Button asChild variant="outline">
          <Link to="/admin/dashboard">Back to Dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/admin/jobs">Manage Jobs</Link>
        </Button>
      </div>
      <h2 className="text-2xl font-semibold mb-4">Users Admin</h2>
      {isLoading && <p>Loading users…</p>}
      {isError && <p className="text-red-500">Failed to load users.</p>}

      <ul className="space-y-3">
        {users?.map((u) => (
          <li
            key={u.id}
            className="p-3 border rounded flex justify-between items-center"
          >
            <div>
              <div className="font-medium">{u.name}</div>
              <div className="text-sm text-muted-foreground">{u.email}</div>
            </div>
            <div className="text-sm uppercase">{u.role}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UsersAdmin;
