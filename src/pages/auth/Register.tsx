import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSignUpMutation } from "@/hooks/mutation/useSignUpMutation";
import { RegisterSchema, type User } from "@/lib/schemas";
import { useNavigate } from "react-router";
import { useAuthStore } from "@/stores/useAuthStore";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

// Validation schema

export type RegisterForm = z.infer<typeof RegisterSchema>;

const Register = () => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { role: "CANDIDATE" },
  });

  const { mutate, isPending, isError, error, data } = useSignUpMutation();
  const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (user) {
      if (user.role === "EMPLOYER") navigate("/dashboard/employer");
      else if (user.role === "CANDIDATE") navigate("/dashboard/candidate");
      else navigate("/admin/dashboard");
    }
  }, [user, navigate]);

  const onSubmit = (formData: RegisterForm) => {
    mutate(formData, {
      onSuccess: (user: User) => {
        setUser(user);
      },
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Register</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input
            id="name"
            type="text"
            {...register("name")}
            autoComplete="name"
            className="mt-1"
          />
          {errors.name && (
            <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input
            id="email"
            type="email"
            {...register("email")}
            autoComplete="email"
            className="mt-1"
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
          )}

          <div className="mt-4">
            <Label>Account type</Label>
            <Controller
              control={control}
              name="role"
              defaultValue="CANDIDATE"
              render={({ field }) => (
                <RadioGroup
                  value={field.value}
                  onValueChange={field.onChange}
                  className="flex gap-4 mt-2"
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="CANDIDATE" id="candidate" />
                    <Label htmlFor="candidate">Candidate</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value="EMPLOYER" id="employer" />
                    <Label htmlFor="employer">Employer</Label>
                  </div>
                </RadioGroup>
              )}
            />
            {errors.role && (
              <p className="text-red-600 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>
        </div>
        <div>
          <Label htmlFor="password">Password</Label>
          <Input
            id="password"
            type="password"
            {...register("password")}
            autoComplete="current-password"
            className="mt-1"
          />
          {errors.password && (
            <p className="text-red-600 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>
        <div className="flex gap-2 items-center">
          <div className="flex-1">
            <Button type="submit" disabled={isPending} className="w-full">
              {isPending ? "Registering..." : "Register"}
            </Button>
          </div>
        </div>
      </form>
      {isError && (
        <div className="mt-4 text-red-600 text-center">{error?.message}</div>
      )}
      {data && (
        <div className="mt-4 text-green-600 text-center">
          Registered as {data.email}
        </div>
      )}
    </div>
  );
};

export default Register;
