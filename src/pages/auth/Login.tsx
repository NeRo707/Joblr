import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSignInMutation } from "@/hooks/mutation/useSignInMutation";
import { LoginSchema, type LoginInput, type User } from "@/lib/schemas";
import { useNavigate } from "react-router";

type LoginForm = LoginInput;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(LoginSchema),
  });

  const { mutate, isPending, isError, error, data } = useSignInMutation();
  const navigate = useNavigate();

  const onSubmit = (formData: LoginForm) => {
    mutate(formData, {
      onSuccess: (user: User) => {
        if (user.role === "EMPLOYER") navigate("/dashboard/employer");
        else if (user.role === "CANDIDATE") navigate("/dashboard/candidate");
        else navigate("/admin/dashboard");
      },
    });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 border rounded-lg shadow">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Signing In..." : "Sign In"}
        </Button>
      </form>
      {isError && (
        <div className="mt-4 text-red-600 text-center">{error?.message}</div>
      )}
      {data && (
        <div className="mt-4 text-green-600 text-center">
          Signed in as {data.email}
        </div>
      )}
    </div>
  );
};

export default Login;
