import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const useAdminStore = create((set, get) => ({
  admin: null,
  token: localStorage.getItem("admin-token") || null,
  users: [],
  files: [],
  isLoggingIn: false,
  isCheckingAuth: true,
  isFetchingUsers: false, // New state variable
  error: null,

  checkAuth: async () => {
    set({ isCheckingAuth: true, error: null });
    const token = localStorage.getItem("admin-token");
    if (!token) {
      set({ isCheckingAuth: false });
      return;
    }
    try {
      const res = await api.get("/admin/check-auth", {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({
        admin: res.data.admin,
        token,
      });
    } catch (error) {
      localStorage.removeItem("admin-token");
      set({ admin: null, token: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  adminSignup: async (data) => {
    set({ isLoggingIn: true, error: null });
    try {
      const res = await api.post("/admin/signup", data);
      toast.success(res.data.message);
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Admin signup failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true, error: null });
    try {
      const res = await api.post("/admin/login", data);
      set({
        token: res.data.token,
        admin: res.data.admin, // Store the admin object
      });
      localStorage.setItem("admin-token", res.data.token);
      toast.success("Admin login successful");
      return { success: true, payment: res.data.admin.payment }; // Return payment status
    } catch (error) {
      const message = error.response?.data?.message || "Admin login failed";
      set({ error: message });
      toast.error(message);
      return { success: false, payment: false };
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: () => {
    set({ admin: null, token: null, users: [], files: [] });
    localStorage.removeItem("admin-token");
    toast.success("Admin logged out successfully");
    return true;
  },

  createUser: async (data) => {
    try {
      const res = await api.post("/admin/createuser", data, {
        headers: { Authorization: `Bearer ${get().token}` },
      });
      toast.success(res.data.message);
      get().getAllUsers(); // Refresh the user list
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to create user";
      toast.error(message);
      return false;
    }
  },

  updateUserStatus: async (id, action, managerEmail) => {
    try {
      const res = await api.put(`/admin/status/${id}`, { action, managerEmail }, {
        headers: { Authorization: `Bearer ${get().token}` },
      });
      toast.success(res.data.message);
      get().getAllUsers(); // Refresh the user list
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update user status";
      toast.error(message);
    }
  },

  getAllUsers: async () => {
    set({ isFetchingUsers: true, error: null }); // Set loading state
    try {
      const res = await api.get("/admin/users", {
        headers: { Authorization: `Bearer ${get().token}` },
      });
      set({ users: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch users";
      toast.error(message);
    } finally {
      set({ isFetchingUsers: false }); // Reset loading state
    }
  },

  getUserFiles: async (userId) => {
    try {
      const res = await api.get(`/admin/users/${userId}/files`, {
        headers: { Authorization: `Bearer ${get().token}` },
      });
      set({ files: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch user files";
      toast.error(message);
      set({ files: [] });
    }
  },
}));
