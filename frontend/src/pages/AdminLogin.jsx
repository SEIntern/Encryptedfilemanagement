import { useState } from "react";
import { useAdminStore } from "../store/useAdminStore";
import { useNavigate, Link } from "react-router-dom";

const AdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useAdminStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { success, payment } = await login(formData);
    if (success) {
      if (payment) {
        navigate("/admin/dashboard");
      } else {
        navigate("/admin/payment"); // Navigate to payment page
      }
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

      {/* 🔹 Centered login box */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
          <h2 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow">
            Admin Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 transition-all duration-300 disabled:opacity-50"
            >
              {isLoggingIn ? "Logging in..." : "Login"}
            </button>
          </form>

          {/* Back to Login button */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full mt-3 bg-gray-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-gray-700 transition-all duration-300"
          >
            Back to User Login
          </button>

          <p className="text-center text-gray-400 mt-4">
            Don't have an admin account?{" "}
            <Link to="/admin/signup" className="text-blue-400 hover:underline">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
