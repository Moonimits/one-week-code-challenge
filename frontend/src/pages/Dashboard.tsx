import { SidebarOpen } from "lucide-react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex flex-col h-screen">
      {/* Navbar */}
      <nav className="navbar w-full bg-base-300">
        <label htmlFor="sidebar-toggle" aria-label="open sidebar" className="btn btn-square btn-ghost lg:hidden">
          {/* Sidebar toggle icon */}
          <SidebarOpen />
        </label>
        <div className="px-4">Dashboard</div>
      </nav>
      <Sidebar>
        <Outlet />
      </Sidebar>
    </div>
  );
};

export default Dashboard;
