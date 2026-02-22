import { createBrowserRouter, Navigate } from "react-router";
import AboutPage from "@/pages/AboutPage";
import NotFoundPage from "@/pages/NotFoundPage";
import Login from "@/pages/auth/Login";
import { AppLayout } from "./App";
import HomePage from "@/pages/HomePage";
import Register from "@/pages/auth/Register";
import PrivateRoute from "@/components/PrivateRoute";
import Profile from "@/pages/user/profile/Profile";
import JobsPage from "@/pages/jobs/Jobs";
import JobsAdmin from "@/pages/admin/jobs/Jobs.admin";
import JobsAdminEdit from "@/pages/admin/jobs/edit/Jobs.admin.edit";
import UsersAdmin from "@/pages/admin/users/Users.admin";
import DashboardAdmin from "@/pages/admin/Dashboard.admin";
import UsersAdminDelete from "@/pages/admin/users/delete/Users.admin.delete";
import UsersAdminAdd from "@/pages/admin/users/add/Users.admin.add";
import UsersAdminEdit from "@/pages/admin/users/edit/Users.admin.edit";
import JobPage from "@/pages/jobs/JobPage";
import CandidateDashboard from "@/pages/dashboard/CandidateDashboard";
import EmployerDashboard from "@/pages/dashboard/EmployerDashboard";
import JobApplicantsPage from "./pages/dashboard/JobApplicantsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <Navigate to="/home" replace /> },
      { path: "home", element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "jobs", element: <JobsPage /> },
      { path: "jobs/:id", element: <JobPage /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },

      // Any authenticated user
      {
        element: <PrivateRoute />,
        children: [{ path: "profile", element: <Profile /> }],
      },

      // CANDIDATE only
      {
        element: <PrivateRoute role="CANDIDATE" />,
        children: [
          { path: "dashboard/candidate", element: <CandidateDashboard /> },
        ],
      },

      // EMPLOYER only
      {
        element: <PrivateRoute role="EMPLOYER" />,
        children: [
          { path: "dashboard/employer", element: <EmployerDashboard /> },
          {
            path: "dashboard/jobs/:jobId/applicants",
            element: <JobApplicantsPage />,
          },
        ],
      },

      // ADMIN only
      {
        element: <PrivateRoute role="ADMIN" />,
        children: [
          { path: "admin/dashboard", element: <DashboardAdmin /> },
          { path: "admin/jobs", element: <JobsAdmin /> },
          { path: "admin/jobs/:id/edit", element: <JobsAdminEdit /> },
          { path: "admin/users", element: <UsersAdmin /> },
          { path: "admin/users/add", element: <UsersAdminAdd /> },
          { path: "admin/users/edit/:id", element: <UsersAdminEdit /> },
          { path: "admin/users/delete/:id", element: <UsersAdminDelete /> },
        ],
      },

      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
