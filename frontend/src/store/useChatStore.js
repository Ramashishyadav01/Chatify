import { create } from "zustand";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";
import { useAuthStore } from "./useAuthStore";

export const useChatStore = create((set, get) => ({
  messages: [],
  users: [],
  chats: [],
  selectedUser: null,
  isUsersLoading: false,
  isMessagesLoading: false,
  activeTab: "chats",
  typingStatus: {}, // { [chatId]: { typing: boolean, senderName: string } }

  setActiveTab: (activeTab) => set({ activeTab }),

  getMyChatPartners: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ chats: res.data, users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load chats");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getUsers: async () => {
    set({ isUsersLoading: true });
    try {
      const res = await axiosInstance.get("/messages/users");
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load users");
    } finally {
      set({ isUsersLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessagesLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load messages");
    } finally {
      set({ isMessagesLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();
    try {
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: [...messages, res.data] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to send message");
    }
  },

  deleteMessageForMe: async (messageId) => {
    try {
      await axiosInstance.put(`/messages/${messageId}/delete-me`);
      set((state) => ({
        messages: state.messages.filter((msg) => msg._id !== messageId),
      }));
      toast.success("Message deleted for you");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete message");
    }
  },

  deleteMessageForEveryone: async (messageId) => {
    try {
      const res = await axiosInstance.put(`/messages/${messageId}/delete-everyone`);
      set((state) => ({
        messages: state.messages.map((msg) =>
          msg._id === messageId ? res.data.message : msg
        ),
      }));
      toast.success("Message deleted for everyone");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete message");
    }
  },

  createGroupChat: async (groupData) => {
    try {
      const res = await axiosInstance.post("/chats/group", groupData);
      set((state) => ({
        users: [res.data, ...state.users],
      }));
      toast.success("Group created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create group");
    }
  },

  subscribeToMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.off("messageReceived");
    socket.off("messageSeen");
    socket.off("messageDelivered");
    socket.off("messageDeleted");
    socket.off("typing");
    socket.off("stopTyping");

    // Real-time message receiver
    socket.on("messageReceived", (newMessage) => {
      const { selectedUser, messages } = get();
      if (!selectedUser) return;

      const isMessageForCurrentChat =
        newMessage.chat?._id === selectedUser._id ||
        newMessage.sender?._id === selectedUser._id;

      if (!isMessageForCurrentChat) return;

      // Play audio notification
      const audio = new Audio("/sounds/notification.mp3");
      audio.play().catch((e) => console.log("Audio play error", e));

      set({ messages: [...messages, newMessage] });

      // Automatically send read receipt if chat is active
      if (newMessage.sender?._id === selectedUser._id) {
        socket.emit("messageSeen", { chatId: newMessage.chat?._id, userId: useAuthStore.getState().authUser._id });
      }
    });

    // Real-time seen tracking
    socket.on("messageSeen", ({ chatId }) => {
      const { selectedUser, messages } = get();
      if (selectedUser && selectedUser._id === chatId) {
        const updated = messages.map((m) =>
          m.sender._id === useAuthStore.getState().authUser._id
            ? { ...m, status: "seen", seenAt: new Date() }
            : m
        );
        set({ messages: updated });
      }
    });

    // Real-time delivery tracking
    socket.on("messageDelivered", ({ messageId }) => {
      const { messages } = get();
      const updated = messages.map((m) =>
        m._id === messageId ? { ...m, status: "delivered", deliveredAt: new Date() } : m
      );
      set({ messages: updated });
    });

    // Real-time deletion tracking
    socket.on("messageDeleted", ({ messageId, chatId }) => {
      const { selectedUser, messages } = get();
      if (selectedUser && selectedUser._id === chatId) {
        const updated = messages.map((m) =>
          m._id === messageId
            ? { ...m, isDeleted: true, content: "This message was deleted", image: "" }
            : m
        );
        set({ messages: updated });
      }
    });

    // Real-time typing indicators
    socket.on("typing", ({ chatId, senderName }) => {
      set((state) => ({
        typingStatus: {
          ...state.typingStatus,
          [chatId]: { typing: true, senderName },
        },
      }));
    });

    socket.on("stopTyping", ({ chatId }) => {
      set((state) => ({
        typingStatus: {
          ...state.typingStatus,
          [chatId]: { typing: false, senderName: "" },
        },
      }));
    });
  },

  unsubscribeFromMessages: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;
    socket.off("messageReceived");
    socket.off("messageSeen");
    socket.off("messageDelivered");
    socket.off("messageDeleted");
    socket.off("typing");
    socket.off("stopTyping");
  },

  setSelectedUser: (selectedUser) => set({ selectedUser }),
}));
