import { useState } from "react";
import { useSuperAdminStore } from "../store/useSuperAdminStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const SuperAdminLogin = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const { login, isLoggingIn } = useSuperAdminStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(formData);
    if (success) {
      navigate("/superadmin/dashboard");
    } else {
      toast.error("Invalid Super Admin credentials");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-800 px-4">
      <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
        <h2 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow">
          Super Admin Login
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
          {/* Back to Login button */}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-gray-700 transition-all duration-300"
          >
            Back to User Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default SuperAdminLogin;
