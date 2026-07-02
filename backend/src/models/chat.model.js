import mongoose from "mongoose";

const chatSchema = new mongoose.Schema(
  {
    chatName: { type: String, trim: true }, // Group ka naam (e.g., "Friends Forever")
    isGroupChat: { type: Boolean, default: false }, // Kya ye group hai?
    users: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // Sare members ki ID yahan aayegi
      },
    ],
    latestMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
    },
    groupAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Group kisne banaya
    },
  },
  { timestamps: true }
);

export const Chat = mongoose.model("Chat", chatSchema);