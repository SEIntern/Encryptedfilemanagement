import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminList from "../components/AdminList";
import AdminPendingList from "../components/AdminPendingList";
import { useSuperAdminStore } from "../store/useSuperAdminStore";

const SuperAdminDashboard = () => {
  const { logout } = useSuperAdminStore();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard"); // default page

  const handleLogout = () => {
    logout();
    navigate("/superadmin/login");
  };

  return (
    <div className="h-screen flex bg-gray-900 text-gray-200">
      {/* Left Sidebar */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-400">Super Admin</div>
        <nav className="flex-1 px-4 space-y-2">
          {/* Dashboard */}
          <button
            onClick={() => setActivePage("dashboard")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "dashboard"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            Dashboard
          </button>

          {/* Admin List */}
          <button
            onClick={() => setActivePage("adminList")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "adminList"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            Admin List
          </button>

          {/* Admin Signup Requests */}
          <button
            onClick={() => setActivePage("signupRequests")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "signupRequests"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            Admin Signup Requests
          </button>

          {/* Settings */}
          <button
            onClick={() => setActivePage("settings")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "settings"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            Settings
          </button>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-red-600 rounded-lg hover:bg-red-700 transition"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Right Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-800">
          <h1 className="text-xl font-semibold capitalize">{activePage}</h1>
          <span className="text-gray-400">Welcome, Super Admin</span>
        </header>
        <div className="p-6">
          {activePage === "dashboard" && (
            <div className="text-gray-300">📊 Dashboard overview here</div>
          )}
          {activePage === "adminList" && <AdminList />}
          {activePage === "signupRequests" && <AdminPendingList />}
          {activePage === "settings" && (
            <div className="text-gray-300">⚙️ Settings page goes here</div>
          )}
        </div>
      </main>
    </div>
  );
};

export default SuperAdminDashboard;
