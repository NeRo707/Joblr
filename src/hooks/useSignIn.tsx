import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router";

const signInUser = async (credentials: { email: string; password: string }) => {
  const response = await axios.post(
    "http://localhost:3000/auth/login",
    credentials,
    { withCredentials: true },
  );
  return response.data.user;
};

export function useSignIn() {
  const navigate = useNavigate();

  return useMutation({
    mutationFn: signInUser,
    onSuccess: () => {
      // Navigate to home on success
      navigate("/home", { replace: true });
    },
    onError: (error) => {
      console.error("Login failed:", error);
      // Don't navigate on error - let the user try again
    },
  });
}
