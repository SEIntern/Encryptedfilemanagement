import { create } from 'zustand';
import api from '../api/api';
import toast from 'react-hot-toast';
import CryptoJS from 'crypto-js';
import axios from 'axios';

export const useFileStore = create((set, get) => ({
  files: [],
  isUploading: false,
  isFetching: false,
  error: null,

  uploadFile: async (file) => {
    set({ isUploading: true, error: null });
    const token = localStorage.getItem('token');

    const getKey = () => {
      let key = localStorage.getItem('encryption_key');
      if (!key) {
        key = CryptoJS.lib.WordArray.random(32).toString(CryptoJS.enc.Hex);
        localStorage.setItem('encryption_key', key);
      }
      return key;
    };

    try {
      const reader = new FileReader();
      reader.onload = async (ev) => {
        const wordArray = CryptoJS.lib.WordArray.create(ev.target.result);
        const iv = CryptoJS.lib.WordArray.random(16);
        const key = getKey();

        const encrypted = CryptoJS.AES.encrypt(wordArray, CryptoJS.enc.Hex.parse(key), { iv });
        const encryptedBase64 = encrypted.ciphertext.toString(CryptoJS.enc.Base64);
        const encryptedBlob = new Blob([encryptedBase64], { type: 'application/octet-stream' });

        const formData = new FormData();
        formData.append('file', encryptedBlob, file.name);
        formData.append('iv', iv.toString(CryptoJS.enc.Hex));
        formData.append('encryptionKey', key);

        await axios.post('http://localhost:5000/api/files/upload', formData, {
          headers: { Authorization: `Bearer ${token}` },
        });

        set({ isUploading: false });
        get().getUserFiles();
        toast.success('File uploaded successfully');
      };
      reader.readAsArrayBuffer(file);
    } catch (error) {
      const message = error.response?.data?.message || 'File upload failed';
      set({ error: message, isUploading: false });
      toast.error(message);
    }
  },

  getUserFiles: async () => {
    set({ isFetching: true, error: null });
    const token = localStorage.getItem('token');
    try {
      const res = await api.get('/files/files', {
        headers: { Authorization: `Bearer ${token}` },
      });
      set({ files: res.data });
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch files';
      set({ error: message });
      toast.error(message);
    } finally {
      set({ isFetching: false });
    }
  },

  downloadFile: async (fileId) => {
    const token = localStorage.getItem('token');
    try {
      const res = await api.get(`/files/download/${fileId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('File download link fetched');
      return res.data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to get download link';
      toast.error(message);
      return null;
    } 
  },

  deleteFile: async (fileId) => {
    const token = localStorage.getItem('token');
    try {
      await api.delete(`/files/delete/${fileId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      set((state) => ({
        files: state.files.filter((f) => f._id !== fileId),
      }));
      toast.success('File deleted successfully');
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to delete file';
      toast.error(message);
    }
  },
  
}));
