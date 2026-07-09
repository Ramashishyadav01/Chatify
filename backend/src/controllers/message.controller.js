import Message from "../models/Message.model.js";
import User from "../models/User.model.js";
import { Chat } from "../models/chat.model.js";
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

// 1. Get Users for Sidebar
export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;

    // Fetch all users except self
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 2. Get Messages in a Chat
export const getMessages = async (req, res) => {
  try {
    const { id: chatIdOrUserId } = req.params;
    const myId = req.user._id;

    let chat = await Chat.findById(chatIdOrUserId);

    if (!chat) {
      // If it's a userId, find the 1-on-1 chat
      chat = await Chat.findOne({
        isGroupChat: false,
        $and: [
          { users: { $elemMatch: { $eq: myId } } },
          { users: { $elemMatch: { $eq: chatIdOrUserId } } },
        ],
      });
    }

    if (!chat) {
      return res.status(200).json([]);
    }

    // Mark incoming messages as seen
    await Message.updateMany(
      {
        chat: chat._id,
        sender: { $ne: myId },
        status: { $ne: "seen" },
      },
      {
        $set: { status: "seen", seenAt: new Date() },
      }
    );

    // Emit seen event to other users in chat
    chat.users.forEach((userId) => {
      if (userId.toString() === myId.toString()) return;
      const socketId = getReceiverSocketId(userId.toString());
      if (socketId) {
        io.to(socketId).emit("messageSeen", { chatId: chat._id, userId: myId });
      }
    });

    // Get messages where myId is not in deletedFor
    const messages = await Message.find({
      chat: chat._id,
      deletedFor: { $ne: myId },
    }).populate("sender", "fullName profilePic email status lastSeen privacySettings");

    res.status(200).json(messages);
  } catch (error) {
    console.log("Error in getMessages: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 3. Send Message (Direct or Group)
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params; // Can be chat ID or user ID
    const senderId = req.user._id;

    // Find the Chat
    let chat = await Chat.findById(receiverId);

    if (!chat) {
      // Try to find direct chat
      chat = await Chat.findOne({
        isGroupChat: false,
        $and: [
          { users: { $elemMatch: { $eq: senderId } } },
          { users: { $elemMatch: { $eq: receiverId } } },
        ],
      });

      // Create if it doesn't exist
      if (!chat) {
        // Prevent chatting if blocked
        const receiverUser = await User.findById(receiverId);
        if (!receiverUser) {
          return res.status(404).json({ message: "Recipient user not found" });
        }

        if (receiverUser.blockedUsers.includes(senderId) || req.user.blockedUsers.includes(receiverId)) {
          return res.status(403).json({ message: "You cannot message this user due to block settings" });
        }

        chat = await Chat.create({
          chatName: "Direct Chat",
          isGroupChat: false,
          users: [senderId, receiverId],
        });
      }
    }

    // Verify membership in chat
    if (!chat.users.some((userId) => userId.toString() === senderId.toString())) {
      return res.status(403).json({ message: "You are not a member of this conversation" });
    }

    // Check if recipient is blocked by sender or vice-versa in group/direct context
    if (!chat.isGroupChat) {
      const otherUserId = chat.users.find((u) => u.toString() !== senderId.toString());
      if (otherUserId) {
        const otherUser = await User.findById(otherUserId);
        if (otherUser && (otherUser.blockedUsers.includes(senderId) || req.user.blockedUsers.includes(otherUserId))) {
          return res.status(403).json({ message: "Message blocked due to block status" });
        }
      }
    }

    let imageUrl = "";
    let messageType = "text";
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
      messageType = "image";
    }

    // Determine initial delivery status
    let messageStatus = "sent";
    let deliveredAt = null;

    // Check if anyone else in the chat is online (for 1-to-1)
    if (!chat.isGroupChat) {
      const recipientId = chat.users.find((id) => id.toString() !== senderId.toString());
      const socketId = getReceiverSocketId(recipientId?.toString());
      if (socketId) {
        messageStatus = "delivered";
        deliveredAt = new Date();
      }
    }

    const newMessage = new Message({
      sender: senderId,
      chat: chat._id,
      content: text || "",
      image: imageUrl,
      messageType,
      status: messageStatus,
      deliveredAt,
      deletedFor: [],
    });

    await newMessage.save();

    // Update latest message in chat
    await Chat.findByIdAndUpdate(chat._id, { latestMessage: newMessage._id });

    // Populate response
    const fullMessage = await Message.findById(newMessage._id)
      .populate("sender", "fullName profilePic email status lastSeen privacySettings")
      .populate({
        path: "chat",
        populate: {
          path: "users",
          select: "fullName profilePic email status lastSeen privacySettings blockedUsers fcmToken",
        },
      });

    // Real-time Emit (Socket.io)
    chat.users.forEach((userId) => {
      if (userId.toString() === senderId.toString()) return;

      const socketId = getReceiverSocketId(userId.toString());
      if (socketId) {
        // Emit new message
        io.to(socketId).emit("messageReceived", fullMessage);

        // Emit delivery receipt if recipient is online
        if (!chat.isGroupChat) {
          io.to(getReceiverSocketId(senderId.toString())).emit("messageDelivered", {
            messageId: newMessage._id,
            chatId: chat._id,
            deliveredAt,
          });
        }
      } else {
        // Trigger offline Push Notification (FCM)
        const recipientUser = fullMessage.chat.users.find(
          (u) => u._id.toString() === userId.toString()
        );
        if (recipientUser && recipientUser.fcmToken) {
          import("../lib/fcm.js").then(({ sendPushNotification }) => {
            sendPushNotification(recipientUser.fcmToken, {
              title: chat.isGroupChat ? `Group: ${chat.chatName}` : fullMessage.sender.fullName,
              body: fullMessage.messageType === "image" ? "📷 Photo" : fullMessage.content,
              data: {
                chatId: chat._id.toString(),
                senderId: senderId.toString(),
              },
            });
          });
        }
      }
    });

    res.status(201).json(fullMessage);
  } catch (error) {
    console.log("Error in sendMessage: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 4. Delete Message for Me
export const deleteMessageForMe = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const message = await Message.findById(id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    // Add user to deletedFor list
    const updatedMessage = await Message.findByIdAndUpdate(
      id,
      { $addToSet: { deletedFor: userId } },
      { new: true }
    );

    res.status(200).json({ message: "Message deleted for me successfully", messageId: id });
  } catch (error) {
    console.error("Error in deleteMessageForMe: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 5. Delete Message for Everyone
export const deleteMessageForEveryone = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const message = await Message.findById(id).populate("chat");
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }

    if (message.sender.toString() !== userId.toString()) {
      return res.status(403).json({ message: "You can only delete your own messages for everyone" });
    }

    // Soft delete: update isDeleted and content
    message.isDeleted = true;
    message.content = "This message was deleted";
    message.image = "";
    await message.save();

    // Emit event to all chat participants
    if (message.chat && message.chat.users) {
      message.chat.users.forEach((participantId) => {
        const socketId = getReceiverSocketId(participantId.toString());
        if (socketId) {
          io.to(socketId).emit("messageDeleted", {
            messageId: id,
            chatId: message.chat._id,
            isDeletedForEveryone: true,
          });
        }
      });
    }

    res.status(200).json({ message: "Message deleted for everyone successfully", message: message });
  } catch (error) {
    console.error("Error in deleteMessageForEveryone: ", error.message);
    res.status(500).json({ message: "Internal server error" });
  }
};