import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";

import { z } from "zod";
import useAddUserQuery from "@/hooks/query/users/useAddUserQuery";

const addUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 8 characters"),
});

type AddUserFormValues = z.infer<typeof addUserSchema>;

const UsersAdminAdd = () => {
  const navigate = useNavigate();
  const addUser = useAddUserQuery();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddUserFormValues>({
    resolver: zodResolver(addUserSchema),
  });

  const onSubmit = async (data: AddUserFormValues) => {
    await addUser.mutateAsync(data);
    navigate("/admin/users");
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Add User</h2>

      <div className="flex gap-4 mb-4">
        <Button asChild variant="outline">
          <Link to="/admin/dashboard">Back to Dashboard</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/admin/users">Manage Users</Link>
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mb-6">
        <div>
          <label className="block text-sm text-muted-foreground">Name</label>
          <input
            className="w-full border rounded px-2 py-1"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-red-500 mt-1">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm text-muted-foreground">Email</label>
          <input
            className="w-full border rounded px-2 py-1"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-red-500 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm text-muted-foreground">
            Password
          </label>
          <input
            type="password"
            className="w-full border rounded px-2 py-1"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {addUser.isError && (
          <p className="text-sm text-red-500">
            Failed to add user. Please try again.
          </p>
        )}

        <Button type="submit" disabled={addUser.isPending}>
          {addUser.isPending ? "Adding…" : "Add User"}
        </Button>
      </form>
    </div>
  );
};

export default UsersAdminAdd;
