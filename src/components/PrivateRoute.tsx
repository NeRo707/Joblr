import { useAuthStore } from "@/stores/useAuthStore";
import React from "react";
import { Navigate, Outlet } from "react-router";

export function PrivateRoute({
  role,
  children,
}: {
  role?: "EMPLOYER" | "CANDIDATE" | "ADMIN";
  children?: React.ReactNode;
}) {
  const user = useAuthStore((s) => s.user);
  if (!user) return <Navigate to="/login" replace />;
  if (role && user.role !== role) return <Navigate to="/" replace />;
  if (children) return <>{children}</>;
  return <Outlet />;
}

export default PrivateRoute;
