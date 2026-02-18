import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useDeleteUserMutation } from "@/hooks/mutation/useDeleteUserMutation";
import { Link, useNavigate, useParams } from "react-router";

const UsersAdminDelete = () => {
  const id = Number(useParams().id);
  const navigate = useNavigate();

  const deleteUserMutation = useDeleteUserMutation(id, () =>
    navigate("/admin/users"),
  );

  if (!id) return <div>Invalid user ID</div>;

  return (
    <div className="container mx-auto p-4">
      <Card>
        <CardHeader>
          <CardTitle>Delete User</CardTitle>
          <CardDescription>
            Are you sure you want to delete this user? This action cannot be
            undone.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-end gap-4">
            <Button asChild variant="outline">
              <Link to="/admin/users">Cancel</Link>
            </Button>
            <Button
              className="cursor-pointer"
              variant="destructive"
              onClick={() => deleteUserMutation.mutate()}
            >
              {deleteUserMutation.isPending ? "Deleting..." : "Delete"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default UsersAdminDelete;
