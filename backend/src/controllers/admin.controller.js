import User from "../models/User.model.js";
import Message from "../models/Message.model.js";
import { Chat } from "../models/chat.model.js";

// 1. Get Admin Dashboard Stats
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "user" });
    const activeUsers = await User.countDocuments({ status: "online", role: "user" });
    const totalMessages = await Message.countDocuments();
    const totalGroups = await Chat.countDocuments({ isGroupChat: true });

    res.status(200).json({
      totalUsers,
      activeUsers,
      totalMessages,
      totalGroups,
    });
  } catch (error) {
    console.error("Error in getAdminStats:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 2. Get All Users (Admin view)
export const getAdminUsers = async (req, res) => {
  try {
    const { search } = req.query;
    let query = { role: "user" };

    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const users = await User.find(query).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error in getAdminUsers:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 3. Block User (Admin)
export const adminBlockUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isBlocked = true;
    await user.save();

    res.status(200).json({ message: "User blocked successfully", user });
  } catch (error) {
    console.error("Error in adminBlockUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 4. Unblock User (Admin)
export const adminUnblockUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.isBlocked = false;
    await user.save();

    res.status(200).json({ message: "User unblocked successfully", user });
  } catch (error) {
    console.error("Error in adminUnblockUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 5. Delete User Account (Admin)
export const adminDeleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete user's messages and profile
    await User.findByIdAndDelete(id);
    await Message.deleteMany({ sender: id });
    // Remove user from chats
    await Chat.updateMany({ users: id }, { $pull: { users: id } });

    res.status(200).json({ message: "User deleted successfully" });
  } catch (error) {
    console.error("Error in adminDeleteUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 6. Manage Groups
export const getAdminGroups = async (req, res) => {
  try {
    const groups = await Chat.find({ isGroupChat: true })
      .populate("groupAdmin", "fullName email")
      .populate("users", "fullName email")
      .sort({ createdAt: -1 });

    res.status(200).json(groups);
  } catch (error) {
    console.error("Error in getAdminGroups:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 7. Delete Group
export const adminDeleteGroup = async (req, res) => {
  try {
    const { id } = req.params;

    const group = await Chat.findOne({ _id: id, isGroupChat: true });
    if (!group) {
      return res.status(404).json({ message: "Group not found" });
    }

    await Chat.findByIdAndDelete(id);
    await Message.deleteMany({ chat: id });

    res.status(200).json({ message: "Group and its messages deleted successfully" });
  } catch (error) {
    console.error("Error in adminDeleteGroup:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
