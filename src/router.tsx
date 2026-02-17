import { createBrowserRouter, Navigate } from "react-router";
import AboutPage from "@/pages/AboutPage";
import NotFoundPage from "@/pages/NotFoundPage";
import Login from "@/pages/auth/Login";
import { AppLayout } from "./App";
import HomePage from "@/pages/HomePage";
import Register from "@/pages/auth/Register";
import { ProtectedRoute } from "@shared/ProtectedRoute";
import Profile from "@/pages/user/profile/Profile";
import JobsPage from "@/pages/jobs/Jobs";
import JobsAdmin from "@/pages/admin/jobs/Jobs.admin";
import UsersAdmin from "@/pages/admin/users/Users.admin";
import DashboardAdmin from "@/pages/admin/Dashboard.admin";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      {
        path: "/",
        element: <Navigate to="/home" />,
      },
      {
        path: "/home",
        element: <HomePage />,
      },
      {
        path: "/about",
        element: (
          <ProtectedRoute>
            <AboutPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/jobs",
        element: (
          <ProtectedRoute>
            <JobsPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/jobs",
        element: (
          <ProtectedRoute>
            <JobsAdmin />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/dashboard",
        element: (
          <ProtectedRoute>
            <DashboardAdmin />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/users",
        element: (
          <ProtectedRoute>
            <UsersAdmin />
          </ProtectedRoute>
        ),
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/register",
        element: <Register />,
      },
    ],
  },
]);
