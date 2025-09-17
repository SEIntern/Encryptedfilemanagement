import { create } from "zustand";
// import api from "../api/api";
import toast from "react-hot-toast";
import axios from "axios";

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});


export const useUserStore = create((set, get) => ({
  // ---------- STATES ----------
  authUser: null,
  token: localStorage.getItem("token") || null,
  role: localStorage.getItem("role") || null,

  // loaders
  isSigningUp: false,
  isLoggingIn: false,
  isCheckingAuth: false,
  isChangingPassword: false,
  isSendingReset: false,

  error: null,

  checkAuth: async () => {
    set({ isCheckingAuth: true, error: null });
    const token = localStorage.getItem("token");
    if (!token) {
      set({ isCheckingAuth: false });
      return;
    }
    try {
      const res = await api.get("/auth/check-auth", {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({
        authUser: res.data.user,
        token,
        role: res.data.user.role,
      });
      localStorage.setItem("role", res.data.user.role);
    } catch (error) {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
      set({ authUser: null, token: null, role: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  signup: async (data) => {
    set({ isSigningUp: true, error: null });
    try {
      await api.post("/auth/signup", data);
      toast.success("Signup successful. Please wait for admin approval.");
      return true;
    } catch (error) {
      const message = error.response?.data?.message || "Signup failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isSigningUp: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true, error: null });
    try {
      const res = await api.post("/auth/login", data);

      set({
        token: res.data.token,
        authUser: res.data.user,
        role: res.data.user.role,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);

      toast.success("Login successful");
      return { success: true, role: res.data.user.role };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed";
      set({ error: message });
      toast.error(message);
      return { success: false, role: null };
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: () => {
    set({ authUser: null, token: null, role: null });
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    toast.success("Logged out successfully");
    return true;
  },

  forgotPassword: async (data) => {
    set({ isSendingReset: true, error: null });
    try {
      const res = await api.post("/auth/forgotpassword", data);
      toast.success(res.data.message || "Password reset successful");
      return true;
    } catch (error) {
      const message =
        error.response?.data?.message || "Password reset failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isSendingReset: false });
    }
  },

  changePassword: async (data) => {
    set({ isChangingPassword: true, error: null });
    try {
      const token = localStorage.getItem("token");
      const res = await api.post("/auth/changepassword", data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.message || "Password changed successfully");
      return true;
    } catch (error) {
      const message =
        error.response?.data?.message || "Password change failed";
      set({ error: message });
      toast.error(message);
      return false;
    } finally {
      set({ isChangingPassword: false });
    }
  },


}));
