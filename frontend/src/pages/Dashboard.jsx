import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FileUpload from "../components/FileUpload";
import FileList from "../components/FileList";
import { useUserStore } from "../store/useUserStore";

const Dashboard = () => {
  const { logout } = useUserStore();
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard"); // default page

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="h-screen flex bg-gray-900 text-gray-200">
      {/* Left Sidebar */}
      <aside className="w-64 bg-gray-800 border-r border-gray-700 flex flex-col">
        <div className="p-6 text-2xl font-bold text-blue-400">User</div>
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

          {/* File Upload */}
          <button
            onClick={() => setActivePage("upload")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "upload"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            Upload File
          </button>

          {/* File List */}
          <button
            onClick={() => setActivePage("fileList")}
            className={`block w-full text-left px-4 py-2 rounded-lg transition ${
              activePage === "fileList"
                ? "bg-gray-700 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            My Files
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
          <span className="text-gray-400">Welcome, User</span>
        </header>
        <div className="p-6">
          {activePage === "dashboard" && (
            <div className="text-gray-300">📊 User dashboard overview here</div>
          )}
          {activePage === "upload" && <FileUpload />}
          {activePage === "fileList" && <FileList />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
