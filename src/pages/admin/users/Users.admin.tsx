import { useUsersQuery } from "@/hooks/query/users/useUsersQuery";
import type { User } from "@/lib/schemas";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";
import { useAuthStore } from "@/stores/useAuthStore";

const UsersAdmin = () => {
  const { data: users, isError, isLoading } = useUsersQuery();
  const current = useAuthStore((s) => s.user);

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
        <Button asChild variant="outline">
          <Link to="/admin/users/add">Add Users</Link>
        </Button>
      </div>
      <h2 className="text-2xl font-semibold mb-4">Users Admin</h2>
      {isLoading && <p>Loading users…</p>}
      {isError && <p className="text-red-500">Failed to load users.</p>}

      <ul className="space-y-3">
        {users &&
          users?.map((u: User) => (
            <li
              key={u.id}
              className="p-3 border rounded grid grid-cols-3 items-center"
            >
              <ul>
                <li className="font-medium">{u.name}</li>
                <li className="text-sm text-muted-foreground">{u.email}</li>
              </ul>
              <p className="text-sm uppercase justify-self-center">{u.role}</p>
              <div className="justify-self-end">
                <Button asChild size="sm">
                  <Link to={`/admin/users/edit/${u.id}`}>Edit</Link>
                </Button>
                <Button asChild size="sm" variant="outline" className="ml-2">
                  <Link to={`/admin/users/delete/${u.id}`}>Delete</Link>
                </Button>
              </div>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default UsersAdmin;
