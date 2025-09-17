import { useState } from "react";
import { useUserStore } from "../store/useUserStore";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { signup, isSigningUp } = useUserStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const success = await signup({
      email: formData.email,
      password: formData.password,
    });

    if (success) {
      navigate("/dashboard"); // or wherever you want after signup
    }
  };

  return (
    <div className="min-h-screen bg-gray-800 flex flex-col">
      {/* 🔹 Header */}
      <header className="flex justify-between items-center px-6 py-4 bg-gray-900 border-b border-gray-700">
        <h1 className="text-2xl font-bold text-blue-400">
          Encrypted File management system
        </h1>
        <Link
          to="/superadmin/login"
          className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
        >
          Super Admin Login
        </Link>
      </header>

      {/* 🔹 Signup Card */}
      <div className="flex flex-1 items-center justify-center px-4">
        <div className="bg-white/10 backdrop-blur-lg p-8 rounded-2xl shadow-2xl w-full max-w-md border border-white/20">
          <h2 className="text-3xl font-extrabold mb-6 text-center text-white drop-shadow">
            Create Account ✨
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

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                placeholder="Re-enter your password"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                className="w-full px-4 py-3 rounded-lg border border-gray-600 bg-gray-800 focus:ring-2 focus:ring-blue-400 focus:outline-none text-white"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isSigningUp}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold text-lg shadow-md hover:bg-blue-700 transition-all duration-300 disabled:opacity-50"
            >
              {isSigningUp ? "Signing up..." : "Sign Up"}
            </button>
          </form>

          <p className="mt-6 text-center text-gray-300 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-400 hover:underline">
              Login
            </Link>
          </p>
          <p className="mt-2 text-center text-gray-300 text-sm">
            Are you an admin?{" "}
            <Link to="/admin/login" className="text-blue-400 hover:underline">
              Admin Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
