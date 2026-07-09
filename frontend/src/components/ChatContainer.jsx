import { useChatStore } from "../store/useChatStore";
import { useEffect, useRef, useState } from "react";
import ChatHeader from "./ChatHeader";
import MessageInput from "./MessageInput";
import MessageSkeleton from "./skeletons/MessageSkeleton";
import { useAuthStore } from "../store/useAuthStore";
import { formatMessageTime } from "../lib/utils";
import { Trash, Check, CheckCheck } from "lucide-react";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    isMessagesLoading,
    selectedUser,
    deleteMessageForMe,
    deleteMessageForEveryone,
    subscribeToMessages,
    unsubscribeFromMessages,
  } = useChatStore();

  const { authUser, socket } = useAuthStore();
  const [deleteTargetMessage, setDeleteTargetMessage] = useState(null);
  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessages(selectedUser._id);

    if (socket) {
      socket.emit("joinChat", selectedUser._id);
    }

    subscribeToMessages();

    return () => unsubscribeFromMessages();
  }, [selectedUser._id, getMessages, subscribeToMessages, unsubscribeFromMessages, socket]);

  useEffect(() => {
    if (messageEndRef.current && messages) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  if (isMessagesLoading) {
    return (
      <div className="flex-1 flex flex-col overflow-auto bg-zinc-950">
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  const renderStatusTicks = (status) => {
    switch (status) {
      case "seen":
        return <CheckCheck className="w-3.5 h-3.5 text-sky-400" />;
      case "delivered":
        return <CheckCheck className="w-3.5 h-3.5 text-zinc-400" />;
      case "sent":
      default:
        return <Check className="w-3.5 h-3.5 text-zinc-400" />;
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-auto bg-zinc-950">
      <ChatHeader />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => {
          const messageSenderId = message.sender?._id || message.senderId || message.sender;
          const isOwnMessage = messageSenderId?.toString() === authUser._id?.toString();

          return (
            <div
              key={message._id}
              className={`chat ${isOwnMessage ? "chat-end" : "chat-start"}`}
              ref={messageEndRef}
            >
              <div className="chat-image avatar">
                <div className="size-10 rounded-full border border-zinc-800 overflow-hidden">
                  <img
                    src={
                      isOwnMessage
                        ? authUser.profilePic || "/avatar.png"
                        : message.sender?.profilePic || selectedUser.profilePic || "/avatar.png"
                    }
                    alt="profile pic"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="chat-header mb-1">
                {!isOwnMessage && (
                  <span className="text-xs font-bold opacity-70 mr-2 text-zinc-400">
                    {message.sender?.fullName || selectedUser.fullName}
                  </span>
                )}
              </div>

              <div className="chat-bubble flex flex-col relative group max-w-sm bg-zinc-900 border border-zinc-850 p-3 rounded-2xl text-zinc-100">
                {/* Image attachments (hides if deleted) */}
                {!message.isDeleted && message.image && message.image.trim() !== "" && (
                  <img
                    src={message.image}
                    alt="Attachment"
                    className="max-w-[240px] rounded-xl mb-2 object-cover"
                  />
                )}

                {/* Content */}
                <p className={message.isDeleted ? "italic text-zinc-500 text-sm" : "text-sm text-zinc-100"}>
                  {message.isDeleted ? "This message was deleted" : message.content || message.text}
                </p>

                {/* Trash Deletion Trigger */}
                {!message.isDeleted && (
                  <button
                    onClick={() => setDeleteTargetMessage({ _id: message._id, isOwn: isOwnMessage })}
                    className="absolute -left-10 top-1/2 -translate-y-1/2 p-2 bg-zinc-900 rounded-full opacity-0 group-hover:opacity-100 transition-opacity border border-zinc-800 hover:bg-zinc-800"
                    title="Delete Message Options"
                  >
                    <Trash size={14} className="text-rose-500" />
                  </button>
                )}
              </div>

              <div className="chat-footer text-[10px] text-zinc-500 mt-1 flex items-center gap-1 font-medium">
                {formatMessageTime(message.createdAt)}
                {isOwnMessage && !message.isDeleted && renderStatusTicks(message.status)}
              </div>
            </div>
          );
        })}
      </div>

      <MessageInput />

      {/* Delete Confirmation Modal */}
      {deleteTargetMessage && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-850 p-6 rounded-2xl max-w-xs w-full text-center space-y-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="font-bold text-lg text-zinc-100">Delete Message?</h3>
            <p className="text-zinc-400 text-xs leading-relaxed">
              Do you want to delete this message? You can remove it for yourself or everyone.
            </p>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => {
                  deleteMessageForMe(deleteTargetMessage._id);
                  setDeleteTargetMessage(null);
                }}
                className="w-full bg-zinc-800 hover:bg-zinc-750 py-2.5 rounded-xl font-bold transition text-zinc-200 text-sm"
              >
                Delete for me
              </button>
              {deleteTargetMessage.isOwn && (
                <button
                  onClick={() => {
                    deleteMessageForEveryone(deleteTargetMessage._id);
                    setDeleteTargetMessage(null);
                  }}
                  className="w-full bg-rose-600 hover:bg-rose-700 py-2.5 rounded-xl font-bold transition text-white text-sm"
                >
                  Delete for everyone
                </button>
              )}
              <button
                onClick={() => setDeleteTargetMessage(null)}
                className="w-full hover:bg-zinc-800/40 py-2.5 rounded-xl text-zinc-400 transition text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatContainer;