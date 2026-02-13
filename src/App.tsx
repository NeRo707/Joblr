import { Outlet } from "react-router";
import Navbar from "@components/navbar/Navbar";

export const AppLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);
