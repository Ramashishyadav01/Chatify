import { Server } from "socket.io";
import http from "http";
import express from "express";
import { ENV } from "./env.js";
import { socketAuthMiddleware } from "../middleware/socket.auth.middleware.js";
import User from "../models/User.model.js";

const app = express();
const server = http.createServer(app);

const allowedOrigins = [ENV.CLIENT_URL, "http://localhost:5000", "http://127.0.0.1:5000", "http://localhost:5173", "http://127.0.0.1:5173"].filter(Boolean);

const io = new Server(server, {
  cors: {
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);
      if (allowedOrigins.includes(origin)) return callback(null, true);
      if (ENV.NODE_ENV === "production") return callback(null, true);
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  },
});

// Authentication middleware
io.use(socketAuthMiddleware);

// Online users map: {userId: socketId}
const userSocketMap = {};

// Active group calls tracker: { chatId: { participants: [{ userId, socketId }], hostId } }
const activeGroupCalls = {};

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

io.on("connection", async (socket) => {
  const userId = socket.user._id.toString();
  console.log("A user connected:", socket.user.fullName);

  userSocketMap[userId] = socket.id;

  // 1. Join user's personal room for direct relays
  socket.join(userId);

  // Update DB status to online
  try {
    await User.findByIdAndUpdate(userId, { status: "online" });
    // Emit presence updates
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
    socket.broadcast.emit("userPresenceChanged", { userId, status: "online" });
  } catch (error) {
    console.error("Error updating online status:", error);
  }

  // ----------------------------------------------
  // 👇 CHAT ROOMS & TYPING LOGIC
  // ----------------------------------------------
  socket.on("joinChat", (chatId) => {
    socket.join(chatId);
    console.log(`User ${socket.user.fullName} joined chat: ${chatId}`);
  });

  socket.on("typing", ({ chatId }) => {
    if (!chatId) return;
    socket.to(chatId).emit("typing", {
      chatId,
      senderName: socket.user.fullName,
      senderId: userId,
    });
  });

  socket.on("stopTyping", ({ chatId }) => {
    if (!chatId) return;
    socket.to(chatId).emit("stopTyping", { chatId });
  });

  // ----------------------------------------------
  // 👇 WebRTC 1-TO-1 CALLS SIGNALING
  // ----------------------------------------------
  socket.on("callInitiate", ({ caller, receiver, callType, callId }) => {
    const receiverSocketId = getReceiverSocketId(receiver);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit("incomingCall", { caller, callType, callId });
    } else {
      socket.emit("callResponse", { status: "offline", callId });
    }
  });

  socket.on("callResponse", ({ targetId, status, callId }) => {
    const targetSocketId = getReceiverSocketId(targetId);
    if (targetSocketId) {
      io.to(targetSocketId).emit("callResponse", { status, callId, targetId: userId });
    }
  });

  socket.on("webrtcSignal", ({ targetId, signalData }) => {
    const targetSocketId = getReceiverSocketId(targetId);
    if (targetSocketId) {
      io.to(targetSocketId).emit("webrtcSignal", { senderId: userId, signalData });
    }
  });

  socket.on("callEnd", ({ targetId, callId }) => {
    const targetSocketId = getReceiverSocketId(targetId);
    if (targetSocketId) {
      io.to(targetSocketId).emit("callEnd", { callId });
    }
  });

  // ----------------------------------------------
  // 👇 WebRTC GROUP CALLS SIGNALING (Mesh)
  // ----------------------------------------------
  socket.on("joinGroupCall", ({ chatId }) => {
    if (!activeGroupCalls[chatId]) {
      activeGroupCalls[chatId] = { participants: [], hostId: userId };
    }

    const call = activeGroupCalls[chatId];
    if (!call.participants.some((p) => p.userId === userId)) {
      call.participants.push({ userId, socketId: socket.id });
    }

    socket.join(`call_${chatId}`);

    // Notify other peers in this room that a new peer has joined
    socket.to(`call_${chatId}`).emit("groupPeerJoined", { peerId: userId, socketId: socket.id });

    // Send back current list of peers in call to client so they can connect
    const otherPeers = call.participants.filter((p) => p.userId !== userId);
    socket.emit("currentGroupCallPeers", otherPeers);
  });

  socket.on("groupSignal", ({ targetSocketId, signalData }) => {
    io.to(targetSocketId).emit("groupSignal", {
      senderSocketId: socket.id,
      senderUserId: userId,
      signalData,
    });
  });

  socket.on("leaveGroupCall", ({ chatId }) => {
    socket.leave(`call_${chatId}`);
    if (activeGroupCalls[chatId]) {
      const call = activeGroupCalls[chatId];
      call.participants = call.participants.filter((p) => p.userId !== userId);
      socket.to(`call_${chatId}`).emit("groupPeerLeft", { peerId: userId, socketId: socket.id });

      if (call.participants.length === 0) {
        delete activeGroupCalls[chatId];
      }
    }
  });

  socket.on("removePeer", ({ chatId, targetUserId }) => {
    const call = activeGroupCalls[chatId];
    if (call && call.hostId === userId) {
      const targetPeer = call.participants.find((p) => p.userId === targetUserId);
      if (targetPeer) {
        io.to(targetPeer.socketId).emit("kickedFromCall", { chatId });
      }
    }
  });

  // ----------------------------------------------
  // 👆 DISCONNECT
  // ----------------------------------------------
  socket.on("disconnect", async () => {
    console.log("A user disconnected:", socket.user.fullName);
    delete userSocketMap[userId];

    // Clean up active group calls if user was in any
    Object.keys(activeGroupCalls).forEach((chatId) => {
      const call = activeGroupCalls[chatId];
      call.participants = call.participants.filter((p) => p.userId !== userId);
      io.to(`call_${chatId}`).emit("groupPeerLeft", { peerId: userId, socketId: socket.id });
      if (call.participants.length === 0) {
        delete activeGroupCalls[chatId];
      }
    });

    try {
      const lastSeen = new Date();
      await User.findByIdAndUpdate(userId, { status: "offline", lastSeen });

      io.emit("getOnlineUsers", Object.keys(userSocketMap));
      socket.broadcast.emit("userPresenceChanged", { userId, status: "offline", lastSeen });
    } catch (error) {
      console.error("Error updating offline status:", error);
    }
  });
});

export { io, app, server };