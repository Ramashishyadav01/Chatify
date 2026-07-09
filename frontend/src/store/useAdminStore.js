import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

export const useAdminStore = create((set, get) => ({
  stats: null,
  users: [],
  groups: [],
  isAdminLoading: false,

  getStats: async () => {
    try {
      const res = await axiosInstance.get("/admin/stats");
      set({ stats: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load admin stats");
    }
  },

  getUsers: async (search = "") => {
    set({ isAdminLoading: true });
    try {
      const res = await axiosInstance.get(`/admin/users?search=${search}`);
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load users");
    } finally {
      set({ isAdminLoading: false });
    }
  },

  blockUser: async (userId) => {
    try {
      const res = await axiosInstance.put(`/admin/users/${userId}/block`);
      set((state) => ({
        users: state.users.map((u) => (u._id === userId ? res.data.user : u)),
      }));
      toast.success("User blocked successfully");
      get().getStats(); // Refresh stats count
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to block user");
    }
  },

  unblockUser: async (userId) => {
    try {
      const res = await axiosInstance.put(`/admin/users/${userId}/unblock`);
      set((state) => ({
        users: state.users.map((u) => (u._id === userId ? res.data.user : u)),
      }));
      toast.success("User unblocked successfully");
      get().getStats();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to unblock user");
    }
  },

  deleteUser: async (userId) => {
    try {
      await axiosInstance.delete(`/admin/users/${userId}`);
      set((state) => ({
        users: state.users.filter((u) => u._id !== userId),
      }));
      toast.success("User account deleted successfully");
      get().getStats();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete user");
    }
  },

  getGroups: async () => {
    set({ isAdminLoading: true });
    try {
      const res = await axiosInstance.get("/admin/groups");
      set({ groups: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load groups");
    } finally {
      set({ isAdminLoading: false });
    }
  },

  deleteGroup: async (groupId) => {
    try {
      await axiosInstance.delete(`/admin/groups/${groupId}`);
      set((state) => ({
        groups: state.groups.filter((g) => g._id !== groupId),
      }));
      toast.success("Group deleted successfully");
      get().getStats();
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete group");
    }
  },
}));
