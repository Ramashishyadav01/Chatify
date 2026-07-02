import Message from "../models/Message.model.js"; 
import User from "../models/User.model.js";       
import { Chat } from "../models/chat.model.js";   
import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from "../lib/socket.js";

// 1. Get Users for Sidebar (Groups removed)
export const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    
    // Sirf Users layein (Excluding self)
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select("-password");
    
    res.status(200).json(filteredUsers);
  } catch (error) {
    console.error("Error in getUsersForSidebar: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 2. Get Messages
export const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    let messages;

    // Check karein kya ye existing Chat ID hai?
    const isChat = await Chat.findById(userToChatId);

    if (isChat) {
        messages = await Message.find({ chat: userToChatId })
          .populate("sender", "fullName profilePic")
          .populate("chat");
    } else {
        // Agar ID User ki hai, to 1-on-1 chat find karo
        const chat = await Chat.findOne({
            isGroupChat: false,
            $and: [
            { users: { $elemMatch: { $eq: myId } } },
            { users: { $elemMatch: { $eq: userToChatId } } },
            ],
        });

        if (chat) {
            messages = await Message.find({ chat: chat._id })
            .populate("sender", "fullName profilePic")
            .populate("chat");
        } else {
            messages = [];
        }
    }

    res.status(200).json(messages || []);
  } catch (error) {
    console.log("Error in getMessages: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 3. Send Message
export const sendMessage = async (req, res) => {
  try {
    const { text, image } = req.body;
    const { id: receiverId } = req.params; // UserID OR ChatID
    const senderId = req.user._id;

    let imageUrl;
    if (image) {
      const uploadResponse = await cloudinary.uploader.upload(image);
      imageUrl = uploadResponse.secure_url;
    }

    // A. Chat find karein or create karein
    let chat = await Chat.findById(receiverId);

    if (!chat) {
      // 1-on-1 logic: Agar Chat ID nahi mili to User ID se dhoondo
      chat = await Chat.findOne({
        isGroupChat: false,
        $and: [
          { users: { $elemMatch: { $eq: senderId } } },
          { users: { $elemMatch: { $eq: receiverId } } },
        ],
      });

      // Agar tab bhi na mile, to nayi chat banao
      if (!chat) {
        chat = await Chat.create({
          chatName: "sender",
          isGroupChat: false,
          users: [senderId, receiverId],
        });
      }
    }

    // B. Message Save karein (Schema ke hisab se 'content' field use kiya)
    const newMessage = new Message({
      sender: senderId,
      content: text, // ✅ FIXED: 'text' -> 'content' to match Schema
      image: imageUrl,
      chat: chat._id, 
    });

    await newMessage.save();

    // Chat ka latestMessage update karein
    await Chat.findByIdAndUpdate(chat._id, { latestMessage: newMessage._id });

    // C. Response populate karein
    const fullMessage = await Message.findOne({ _id: newMessage._id })
      .populate("sender", "fullName profilePic")
      .populate({
        path: "chat",
        populate: {
          path: "users",
          select: "fullName profilePic email", 
        },
      });

    // D. Real-time Emission (Socket.io)
    if (fullMessage.chat && fullMessage.chat.users) {
        fullMessage.chat.users.forEach((user) => {
            if(user._id.toString() === senderId.toString()) return;
            
            io.to(user._id.toString()).emit("newMessage", fullMessage);
        });
    }

    res.status(201).json(fullMessage);
  } catch (error) {
    console.log("Error in sendMessage: ", error.message);
    res.status(500).json({ error: "Internal server error" });
  }
};

// 4. Delete Message
export const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;
        const userId = req.user._id;

        const message = await Message.findById(id);
        if(!message) return res.status(404).json({ message: "Message not found" });

        if(message.sender.toString() !== userId.toString()) {
            return res.status(403).json({ message: "You can only delete your own messages" });
        }

        await Message.findByIdAndDelete(id);
        res.status(200).json({ message: "Message deleted successfully" });

    } catch (error) {
        console.log("Error in deleteMessage: ", error.message);
        res.status(500).json({ message: "Internal Server Error" });
    }
};