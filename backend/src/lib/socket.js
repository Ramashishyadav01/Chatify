
import { Server } from "socket.io";
import http from "http";
import express from "express";
import { ENV } from "./env.js";
import { socketAuthMiddleware } from "../middleware/socket.auth.middleware.js";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: [ENV.CLIENT_URL],
    credentials: true,
  },
});

// Authentication middleware (User identify karne ke liye)
io.use(socketAuthMiddleware);

// Helper to get socket id
export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

// Online users map
const userSocketMap = {}; // {userId: socketId}

io.on("connection", (socket) => {
  const userId = socket.user._id.toString();
  console.log("A user connected:", socket.user.fullName);

  userSocketMap[userId] = socket.id;

  // 1. User ko apne khud ke ID wale room me join karao (Direct messages ke liye)
  socket.join(userId);

  // Online users update bhejo
  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  // ----------------------------------------------
  // 👇 GROUP CHAT & TYPING LOGIC
  // ----------------------------------------------

  // 2. Join Chat Room (Frontend se `joinChat` event aana chahiye jab chat open ho)
  socket.on("joinChat", (chatId) => {
    socket.join(chatId);
    console.log(`User ${socket.user.fullName} joined chat: ${chatId}`);
  });

  // 3. Typing Indicator (With Name)
  // Frontend se bhejein: socket.emit("typing", { chatId: selectedUser._id })
  socket.on("typing", ({ chatId }) => {
    if (!chatId) return;
    
    // Sirf us room ke logon ko bhejo (Sender ko chhod kar)
    socket.to(chatId).emit("typing", {
      chatId,
      senderName: socket.user.fullName, // ✅ Yeh zaroori hai "Who is typing" ke liye
      senderId: userId
    });
  });

  socket.on("stopTyping", ({ chatId }) => {
    if (!chatId) return;
    socket.to(chatId).emit("stopTyping", { chatId });
  });

  // ----------------------------------------------
  // 👆 END LOGIC
  // ----------------------------------------------

  socket.on("disconnect", () => {
    console.log("A user disconnected:", socket.user.fullName);
    delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });
});

export { io, app, server };