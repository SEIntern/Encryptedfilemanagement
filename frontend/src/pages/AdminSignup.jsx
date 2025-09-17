import { useState } from "react";
import { useAdminStore } from "../store/useAdminStore";
import { useNavigate, Link } from "react-router-dom";

const AdminSignup = () => {
  const [companyname, setCompanyname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const adminSignup = useAdminStore((state) => state.adminSignup);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await adminSignup({ companyname, email, password });
    if (success) {
      navigate("/admin/login");
    }
  };

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col">
      {/* 🔹 Header always on top */}
      <header className="flex justify-between items-center px-6 py-4 bg-gray-900 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-blue-400">
          Encrypted File Management System
        </h1>
        <Link
          to="/superadmin/login"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Super Admin Login
        </Link>
      </header>

      {/* 🔹 Centered signup box */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
          <h2 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow">
            Admin Signup
          </h2>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Company Name
              </label>
              <input
                id="companyname"
                name="companyname"
                type="text"
                required
                className="w-full px-4 py-3 mt-1 border border-gray-600 bg-gray-800 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                value={companyname}
                onChange={(e) => setCompanyname(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full px-4 py-3 mt-1 border border-gray-600 bg-gray-800 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="w-full px-4 py-3 mt-1 border border-gray-600 bg-gray-800 rounded-lg focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 transition-all duration-300"
            >
              Sign up
            </button>
          </form>

          {/* Back to Login button */}
          <button
            type="button"
            onClick={() => navigate("/admin/login")}
            className="w-full mt-3 bg-gray-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-gray-700 transition-all duration-300"
          >
            Back to Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSignup;
