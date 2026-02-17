import { useUserStore } from "@/stores/useUserStore";
import { Button } from "@/components/ui/button";
import { Link } from "react-router";

const DashboardAdmin = () => {
  const user = useUserStore((s) => s.user);
  if (!user) return <div>Please log in.</div>;
  if (user.role !== "ADMIN") return <div>Access denied — admin only.</div>;

  return (
    <div className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
      <p className="mt-4 mb-6">
        Welcome, {user.name}. Use the links below to manage users and jobs.
      </p>
      <div className="flex gap-4">
        <Button asChild variant="default">
          <Link to="/admin/users">Manage Users</Link>
        </Button>
        <Button asChild variant="default">
          <Link to="/admin/jobs">Manage Jobs</Link>
        </Button>
      </div>
    </div>
  );
};

export default DashboardAdmin;
