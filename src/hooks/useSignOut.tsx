// hooks/useLogout.js or similar file
import { queryClient } from "@/lib/queryClient";
import { useUserStore } from "@/stores/useUserStore";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useNavigate } from "react-router"; // Assuming you use React Router

const signOutUser = async () => {
  return axios.post(
    "http://localhost:3000/auth/logout",
    {},
    { withCredentials: true },
  );
};

export function useSignOut() {
  const navigate = useNavigate();
  const userStore = useUserStore();
  return useMutation({
    mutationFn: signOutUser,
    onSuccess: () => {
      queryClient.clear();
      userStore.clearUser();
      navigate("/home", { replace: true });
    },
    onError: (error) => {
      // Even if server fails, clear locally and redirect
      console.error("Logout failed:", error);
      queryClient.clear();
      navigate("/home", { replace: true });
    },
  });
}
