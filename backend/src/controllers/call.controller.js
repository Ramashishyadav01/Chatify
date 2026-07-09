import Call from "../models/Call.model.js";
import User from "../models/User.model.js";

// 1. Log calling start
export const initiateCallLog = async (req, res) => {
  try {
    const { receiverId, callType, isGroupCall, chat } = req.body;
    const callerId = req.user._id;

    const newCall = new Call({
      caller: callerId,
      receiver: isGroupCall ? null : receiverId,
      callType,
      isGroupCall,
      chat: chat || null,
      participants: [{ user: callerId, status: "joined" }],
      status: "ongoing",
      startedAt: new Date(),
    });

    if (receiverId && !isGroupCall) {
      newCall.participants.push({ user: receiverId, status: "joined" });
    }

    await newCall.save();
    res.status(201).json(newCall);
  } catch (error) {
    console.error("Error in initiateCallLog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 2. Log calling end (Update duration and status)
export const endCallLog = async (req, res) => {
  try {
    const { id } = req.params;
    const { duration, status } = req.body; // status: completed, declined, missed, busy

    const call = await Call.findById(id);
    if (!call) {
      return res.status(404).json({ message: "Call log not found" });
    }

    call.duration = duration || 0;
    call.status = status || "completed";
    call.endedAt = new Date();
    await call.save();

    res.status(200).json(call);
  } catch (error) {
    console.error("Error in endCallLog:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 3. Get User Calling History
export const getCallHistory = async (req, res) => {
  try {
    const userId = req.user._id;

    const history = await Call.find({
      $or: [
        { caller: userId },
        { receiver: userId },
        { "participants.user": userId },
      ],
    })
      .populate("caller", "fullName profilePic email")
      .populate("receiver", "fullName profilePic email")
      .populate("participants.user", "fullName profilePic")
      .sort({ createdAt: -1 })
      .limit(50);

    res.status(200).json(history);
  } catch (error) {
    console.error("Error in getCallHistory:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
