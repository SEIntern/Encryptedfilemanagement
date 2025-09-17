import { create } from "zustand";
import toast from "react-hot-toast";
import axios from "axios";
import { useUserStore } from "./useUserStore";

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
});

export const useManagerStore = create((set, get) => ({
  users: [],
  files: [],
  pendingFiles: [], // New state for pending files
  isFetchingUsers: false,
  isFetchingFiles: false,
  isFetchingPendingFiles: false, // New state for pending files loading

  getAssignedUsers: async () => {
    set({ isFetchingUsers: true });
    try {
      const token = useUserStore.getState().token;
      const res = await api.get("/manager/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ users: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch users";
      toast.error(message);
    } finally {
      set({ isFetchingUsers: false });
    }
  },

  getSpecificUserFiles: async (userId) => {
    set({ isFetchingFiles: true, files: [] });
    try {
      const token = useUserStore.getState().token;
      const res = await api.get(`/manager/users/${userId}/files`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ files: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch user files";
      toast.error(message);
      set({ files: [] });
    } finally {
      set({ isFetchingFiles: false });
    }
  },

  getPendingFiles: async () => {
    set({ isFetchingPendingFiles: true, pendingFiles: [] });
    try {
      const token = useUserStore.getState().token;
      const res = await api.get("/manager/files", {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ pendingFiles: res.data });
    } catch (error) {
      const message = error.response?.data?.message || "Failed to fetch pending files";
      toast.error(message);
      set({ pendingFiles: [] });
    } finally {
      set({ isFetchingPendingFiles: false });
    }
  },

  updateFileStatus: async (fileId, action) => {
    try {
      const token = useUserStore.getState().token;
      const res = await api.put(`/manager/filestatus/${fileId}`, { action }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success(res.data.message);
      // Refresh pending files after update
      get().getPendingFiles();
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update file status";
      toast.error(message);
    }
  },
}));