import { create } from "zustand";
import api from "../api/api";
import toast from "react-hot-toast";

export const useAdminStore = create((set, get) => ({
  // ---------- STATES ----------
  adminUser: null,
  token: localStorage.getItem("adminToken") || null,
  role: "admin",

  // loaders
  isSigningUp: false,
  isLoggingIn: false,
  isFetchingUsers: false,
  isCreatingUser: false,
  isUpdatingStatus: false,

  // error state
  error: null,

  // ---------- LOGIN ----------
  login: async (data) => {
    set({ isLoggingIn: true, error: null });
    try {
      const res = await api.post("/admin/login", data);
      set({
        adminUser: res.data.admin,
        token: res.data.token,
      });
      localStorage.setItem("adminToken", res.data.token);
      toast.success("Admin login successful");
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Admin login failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isLoggingIn: false });
    }
  },

  // ---------- SIGNUP ----------
  signup: async (data) => {
    set({ isSigningUp: true, error: null });
    try {
      await api.post("/admin/signup", data);
      toast.success("Admin signup successful");
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Admin signup failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isSigningUp: false });
    }
  },

  // ---------- LOGOUT ----------
  logout: () => {
    set({ adminUser: null, token: null });
    localStorage.removeItem("adminToken");
    toast.success("Admin logged out successfully");
    return true;
  },

  // ---------- CREATE USER ----------
  createUser: async (data) => {
    set({ isCreatingUser: true, error: null });
    try {
      const token = localStorage.getItem("adminToken");
      const res = await api.post("/admin/createuser", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User created successfully");
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || "User creation failed";
      set({ error: message });
      toast.error(message);
      return null;
    } finally {
      set({ isCreatingUser: false });
    }
  },

  // ---------- GET ALL USERS ----------
  getAllUsers: async () => {
    set({ isFetchingUsers: true, error: null });
    try {
      const token = localStorage.getItem("adminToken");
      const res = await api.get("/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch users";
      set({ error: message });
      toast.error(message);
      return [];
    } finally {
      set({ isFetchingUsers: false });
    }
  },

  // ---------- GET USER FILE ----------
  getUserFile: async (userId) => {
    try {
      const token = localStorage.getItem("adminToken");
      const res = await api.get(`/admin/users/${userId}/files`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch user files";
      set({ error: message });
      toast.error(message);
      return null;
    }
  },

  // ---------- UPDATE USER STATUS ----------
  UserStatus: async (id, data) => {
    set({ isUpdatingStatus: true, error: null });
    try {
      const token = localStorage.getItem("adminToken");
      const res = await api.put(`/admin/status/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("User status updated successfully");
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update user status";
      set({ error: message });
      toast.error(message);
      return null;
    } finally {
      set({ isUpdatingStatus: false });
    }
  },
}));
