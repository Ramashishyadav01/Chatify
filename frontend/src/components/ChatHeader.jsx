import React, { useEffect, useState } from "react";
import { X, Phone, Video } from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useChatStore } from "../store/useChatStore";
import { useCallStore } from "../store/useCallStore";

const ChatHeader = () => {
  const { selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers, socket } = useAuthStore();
  const { initiateCall } = useCallStore();
  const [typingStatus, setTypingStatus] = useState("");

  useEffect(() => {
    if (!socket) return;

    const handleTyping = ({ senderId }) => {
      if (selectedUser && senderId?.toString() === selectedUser._id?.toString()) {
        setTypingStatus("Typing...");
      }
    };

    const handleStopTyping = ({ senderId }) => {
      if (selectedUser && senderId?.toString() === selectedUser._id?.toString()) {
        setTypingStatus("");
      }
    };

    socket.on("typing", handleTyping);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
    };
  }, [socket, selectedUser]);

  const isOnline = selectedUser && onlineUsers.includes(selectedUser._id?.toString());

  const formatLastSeen = (dateStr) => {
    if (!dateStr) return "Offline";
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now - date;
      const diffHrs = diffMs / (1000 * 60 * 60);

      const timeString = date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

      if (diffHrs < 24 && date.getDate() === now.getDate()) {
        return `Last seen today at ${timeString}`;
      } else if (diffHrs < 48 && new Date(now - 86400000).getDate() === date.getDate()) {
        return `Last seen yesterday at ${timeString}`;
      } else {
        return `Last seen on ${date.toLocaleDateString()} at ${timeString}`;
      }
    } catch (e) {
      return "Offline";
    }
  };

  const showLastSeen = selectedUser?.privacySettings?.showLastSeen ?? true;

  const handleAudioCall = () => {
    if (selectedUser) {
      initiateCall(selectedUser._id, "audio", selectedUser.isGroupChat, selectedUser.isGroupChat ? selectedUser._id : null);
    }
  };

  const handleVideoCall = () => {
    if (selectedUser) {
      initiateCall(selectedUser._id, "video", selectedUser.isGroupChat, selectedUser.isGroupChat ? selectedUser._id : null);
    }
  };

  return (
    <div className="p-3 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="avatar">
            <div className="size-10 rounded-full relative">
              <img
                src={selectedUser.profilePic || "/avatar.png"}
                alt={selectedUser.fullName || selectedUser.chatName}
                className="rounded-full object-cover w-10 h-10"
              />
            </div>
          </div>

          <div>
            <h3 className="font-medium text-slate-200">{selectedUser.fullName || selectedUser.chatName}</h3>
            <p className="text-xs">
              {typingStatus ? (
                <span className="text-cyan-400 font-semibold animate-pulse">{typingStatus}</span>
              ) : isOnline ? (
                <span className="text-emerald-500 font-semibold">Online</span>
              ) : (
                <span className="text-zinc-500">
                  {showLastSeen ? formatLastSeen(selectedUser.lastSeen) : "Offline"}
                </span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-zinc-400">
          {/* Audio Call */}
          <button
            onClick={handleAudioCall}
            className="hover:text-zinc-200 transition"
            title="Start Audio Call"
          >
            <Phone className="w-5 h-5" />
          </button>

          {/* Video Call */}
          <button
            onClick={handleVideoCall}
            className="hover:text-zinc-200 transition"
            title="Start Video Call"
          >
            <Video className="w-5 h-5" />
          </button>

          <div className="h-4 w-px bg-zinc-850" />

          {/* Close Chat */}
          <button onClick={() => setSelectedUser(null)} className="hover:text-zinc-200 transition">
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatHeader;