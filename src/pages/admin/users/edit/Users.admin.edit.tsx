import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "react-router";

import { z } from "zod";
import { useUsersQuery } from "@/hooks/query/users/useUsersQuery";
import type { User } from "@/lib/schemas";
import useUpdateUserMutation from "@/hooks/mutation/useUpdateUserMutation";

const editUserSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.email("Invalid email address"),
  // password is optional on edit (leave blank to keep current password)
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .or(z.literal(""))
    .optional(),
});

type EditUserFormValues = z.infer<typeof editUserSchema>;

type UpdateUserPayload = Required<Pick<EditUserFormValues, "name" | "email">> &
  Pick<EditUserFormValues, "password">;

const UsersAdminEdit = () => {
  const navigate = useNavigate();
  const params = useParams();
  const id = Number(params.id);

  const { data: users } = useUsersQuery();
  const user = users?.find((u: User) => Number(u.id) === id) ?? null;

  const updateUser = useUpdateUserMutation(id, () => navigate("/admin/users"));

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EditUserFormValues>({
    resolver: zodResolver(editUserSchema),
    defaultValues: { name: "", email: "", password: undefined },
  });

  useEffect(() => {
    if (user) {
      reset({ name: user.name, email: user.email, password: undefined });
    }
  }, [user, reset]);

  if (isNaN(id)) return <div>Invalid user ID</div>;
  if (!user) return <div className="p-4">Loading user…</div>;

  const onSubmit = async (data: EditUserFormValues) => {
    const payload: UpdateUserPayload = { name: data.name, email: data.email };
    if (data.password && data.password.trim().length > 0) {
      payload.password = data.password;
    }
    await updateUser.mutateAsync(payload);
  };

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Edit User</h2>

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
            placeholder="Leave blank to keep current password"
            {...register("password")}
          />
          {errors.password && (
            <p className="text-sm text-red-500 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {updateUser.isError && (
          <p className="text-sm text-red-500">
            Failed to update user. Please try again.
          </p>
        )}

        <Button type="submit" disabled={updateUser.isPending}>
          {updateUser.isPending ? "Saving…" : "Save changes"}
        </Button>
      </form>
    </div>
  );
};

export default UsersAdminEdit;
