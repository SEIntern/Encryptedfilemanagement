 { create } from 'zustand';
import * as api from '../api';

/**
 * ====================================================================
 * Posts Slice
 *
 * Manages state related to posts (fetching, creating, updating, etc.)
 * ====================================================================
 */
const createPostSlice = (set) => ({
  posts: [],
  isLoading: false,
  error: null,

  fetchPosts: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.fetchPosts();
      set({ posts: data, isLoading: false });
    } catch (error) {
      console.error('Failed to fetch posts:', error);
      set({ error: error.message, isLoading: false });
    }
  },

  createPost: async (post) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await api.createPost(post);
      set((state) => ({
        posts: [...state.posts, data],
        isLoading: false,
      }));
    } catch (error) {
      console.error('Failed to create post:', error);
      set({ error: error.message, isLoading: false });
    }
  },

  updatePost: async (id, post) => {
    try {
      const { data } = await api.updatePost(id, post);
      set((state) => ({
        posts: state.posts.map((p) => (p._id === id ? data : p)),
      }));
    } catch (error) {
      console.error('Failed to update post:', error);
      // Optionally set an error state
    }
  },

  deletePost: async (id) => {
    try {
      await api.deletePost(id);
      set((state) => ({
        posts: state.posts.filter((p) => p._id !== id),
      }));
    } catch (error) {
      console.error('Failed to delete post:', error);
      // Optionally set an error state
    }
  },

  likePost: async (id) => {
    try {
      const { data } = await api.likePost(id);
      set((state) => ({
        posts: state.posts.map((p) => (p._id === id ? data : p)),
      }));
    } catch (error) {
      console.error('Failed to like post:', error);
    }
  },
});

/**
 * ====================================================================
 * Auth Slice
 *
 * Manages state related to user authentication (login, logout, etc.)
 * ====================================================================
 */
const createAuthSlice = (set) => ({
  authData: null,
  authError: null,
  isAuthLoading: false,

  // Initialize auth state from localStorage
  loadUser: () => {
    const profile = localStorage.getItem('profile');
    if (profile) {
      set({ authData: JSON.parse(profile) });
    }
  },

  signIn: async (formData) => {
    set({ isAuthLoading: true, authError: null });
    try {
      const { data } = await api.signIn(formData);
      localStorage.setItem('profile', JSON.stringify(data));
      set({ authData: data, isAuthLoading: false });
    } catch (error) {
      console.error('Sign in failed:', error);
      const errorMessage = error.response?.data?.message || 'Sign in failed. Please try again.';
      set({ authError: errorMessage, isAuthLoading: false });
    }
  },

  signUp: async (formData) => {
    set({ isAuthLoading: true, authError: null });
    try {
      const { data } = await api.signUp(formData);
      localStorage.setItem('profile', JSON.stringify(data));
      set({ authData: data, isAuthLoading: false });
    } catch (error) {
      console.error('Sign up failed:', error);
      const errorMessage = error.response?.data?.message || 'Sign up failed. Please try again.';
      set({ authError: errorMessage, isAuthLoading: false });
    }
  },

  logout: () => {
    localStorage.removeItem('profile');
    set({ authData: null, authError: null });
  },
});

/**
 * ====================================================================
 * Combined Store
 *
 * Combines all slices into a single global store.
 * ====================================================================
 */
export const useGlobalStore = create((...a) => ({
  ...createPostSlice(...a),
  ...createAuthSlice(...a),
}));
