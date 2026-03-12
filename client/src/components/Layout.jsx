import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-secondary text-white">
      <Navbar />
      <Outlet />
    </div>
  );
}
