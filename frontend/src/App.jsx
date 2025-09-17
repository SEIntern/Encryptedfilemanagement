import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import AdminLogin from "./pages/AdminLogin";
import AdminSignup from "./pages/AdminSignup";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import SuperAdminLogin from "./pages/SuperAdminLogin";
import SuperAdminDashboard from "./pages/SuperAdminDashboard";
import AdminPayment from "./pages/AdminPayment"; // New import
import ManagerDashboard from "./pages/ManagerDashboard";
import { Toaster } from "react-hot-toast";
import { useUserStore } from "./store/useUserStore";
import { useAdminStore } from "./store/useAdminStore";
import { useSuperAdminStore } from "./store/useSuperAdminStore";

function App() {
  const { token: userToken, role: userRole } = useUserStore();
  const { token: adminToken } = useAdminStore();
  const { token: superAdminToken } = useSuperAdminStore();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={userToken ? (userRole === 'manager' ? <Navigate to="/manager/dashboard" /> : <Navigate to="/dashboard" />) : <Login />} />
        <Route path="/signup" element={userToken ? <Navigate to="/dashboard" /> : <Signup />} />
        <Route path="/dashboard" element={userToken ? (userRole === 'manager' ? <Navigate to="/manager/dashboard" /> : <Dashboard />) : <Navigate to="/login" />} />

        <Route path="/manager/dashboard" element={userToken && userRole === 'manager' ? <ManagerDashboard /> : <Navigate to="/login" />} />

        <Route path="/admin/login" element={adminToken ? <Navigate to="/admin/dashboard" /> : <AdminLogin />} />
        <Route path="/admin/signup" element={adminToken ? <Navigate to="/admin/login" /> : <AdminSignup />} />
        
        <Route path="/admin/dashboard" element={adminToken ? <AdminDashboard /> : <Navigate to="/admin/login" />} />
        <Route path="/admin/payment" element={<AdminPayment />} /> {/* New route */}

        {/* Super Admin Routes */}
        <Route path="/superadmin/login" element={superAdminToken ? <Navigate to="/superadmin/dashboard" /> : <SuperAdminLogin />} />
        <Route path="/superadmin/dashboard" element={superAdminToken ? <SuperAdminDashboard /> : <Navigate to="/superadmin/login" />} />
      </Routes>
      {/* ✅ Toast container */}
      <Toaster position="top-right" reverseOrder={false} />
    </Router>
  );
}

export default App;
