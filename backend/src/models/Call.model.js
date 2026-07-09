import mongoose from "mongoose";

const callSchema = new mongoose.Schema(
  {
    caller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false, // Optional for direct calls, null for group calls
    },
    callType: {
      type: String,
      enum: ["audio", "video"],
      required: true,
    },
    isGroupCall: {
      type: Boolean,
      default: false,
    },
    chat: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Chat",
    },
    participants: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        status: {
          type: String,
          enum: ["joined", "left", "declined", "missed"],
          default: "joined",
        },
      },
    ],
    duration: {
      type: Number, // in seconds
      default: 0,
    },
    status: {
      type: String,
      enum: ["missed", "completed", "declined", "busy", "ongoing"],
      default: "ongoing",
    },
    startedAt: {
      type: Date,
      default: Date.now,
    },
    endedAt: {
      type: Date,
    },
  },
  { timestamps: true }
);

const Call = mongoose.models.Call || mongoose.model("Call", callSchema);

export default Call;
