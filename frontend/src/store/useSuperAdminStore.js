import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:5000/api/superadmin',
});

export const useSuperAdminStore = create((set, get) => ({
  superAdmin: null,
  token: localStorage.getItem("superadmin-token") || null,
  admins: [], // New state variable
  isLoggingIn: false,
  isCheckingAuth: true,
  error: null,

    checkAuth: async () => {
    set({ isCheckingAuth: true, error: null });
    const token = localStorage.getItem("superadmin-token");
    if (!token) {
      set({ isCheckingAuth: false });
      return;
    }
    try {
      const res = await api.get("/check-auth", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.data.superAdmin && res.data.superAdmin.role === 'super_admin') {
        set({
            superAdmin: res.data.superAdmin,
            token,
        });
      } else {
        throw new Error("Not a super admin");
      }
    } catch (error) {
      localStorage.removeItem("superadmin-token");
      set({ superAdmin: null, token: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true, error: null });
    try {
      const res = await api.post("/login", data);
      set({
        token: res.data.token,
        superAdmin: { role: res.data.role }
      });
      localStorage.setItem("superadmin-token", res.data.token);
      toast.success("Super Admin login successful");
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Super Admin login failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: () => {
    set({ superAdmin: null, token: null, admins: [] }); 
    localStorage.removeItem("superadmin-token");
    toast.success("Super Admin logged out successfully");
    return true;
  },

  updateAdminStatus: async (id, action) => {
    try {
      const res = await api.put(`/status/${id}`, { action }, {
        headers: { Authorization: `Bearer ${get().token}` },
      });
      toast.success(res.data.message);
      get().getAdmins(); // Refresh the admin list after status update
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update admin status";
      toast.error(message);
    }
  },

  // New function to fetch admins
  getAdmins: async () => {
    const token = get().token;
    if (!token) {
      return;
    }
    try {
      const res = await api.get("/admins", {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ admins: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch admins";
      toast.error(message);
    }
  },
}));
