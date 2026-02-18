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
import JobsAdminEdit from "@/pages/admin/jobs/edit/Jobs.admin.edit";
import UsersAdmin from "@/pages/admin/users/Users.admin";
import DashboardAdmin from "@/pages/admin/Dashboard.admin";
import UsersAdminDelete from "./pages/admin/users/delete/Users.admin.delete";
import UsersAdminAdd from "./pages/admin/users/add/Users.admin.add";
import UsersAdminEdit from "./pages/admin/users/edit/Users.admin.edit";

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
        path: "/admin/jobs/:id/edit",
        element: (
          <ProtectedRoute>
            <JobsAdminEdit />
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
        path: "/admin/users/add",
        element: (
          <ProtectedRoute>
            <UsersAdminAdd />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/users/delete/:id",
        element: (
          <ProtectedRoute>
            <UsersAdminDelete />
          </ProtectedRoute>
        ),
      },
      {
        path: "/admin/users/edit/:id",
        element: (
          <ProtectedRoute>
            <UsersAdminEdit />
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
