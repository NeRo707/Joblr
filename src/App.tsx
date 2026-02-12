import { Outlet } from "react-router";
import Navbar from "./pages/_components/Navbar";

export const AppLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);
