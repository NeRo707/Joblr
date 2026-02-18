import { api } from "@/lib/axios";
import type { RegisterForm } from "@/pages/auth/Register";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router";

const signUpUser = async (credentials: RegisterForm) => {
  const response = await api.post(
    "http://localhost:3000/auth/register",
    credentials,
    { withCredentials: true },
  );
  return response.data.user;
};

export function useSignUpMutation() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signUpUser,
    onSuccess: () => {
      // Navigate to home on success
      navigate("/home", { replace: true });
    },
    onError: (error) => {
      console.error("Registration failed:", error);
      // Don't navigate on error - let the user try again
    },
  });
}
