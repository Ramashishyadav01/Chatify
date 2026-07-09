import React from "react";
import { useCallStore } from "../../store/useCallStore";
import { Phone, PhoneOff, Video } from "lucide-react";

export default function IncomingCallPopup() {
  const { callStatus, activeCall, acceptCall, rejectCall } = useCallStore();

  if (callStatus !== "incoming" || !activeCall) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999] flex items-center justify-center p-4">
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl w-full max-w-sm p-6 flex flex-col items-center text-center shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <div className="relative mb-4">
          <img
            src={activeCall.caller.profilePic || "/avatar.png"}
            alt={activeCall.caller.fullName}
            className="w-24 h-24 rounded-full object-cover border-4 border-zinc-800"
          />
          <div className="absolute bottom-0 right-0 p-2 bg-emerald-500 rounded-full text-white">
            {activeCall.callType === "video" ? <Video className="w-5 h-5" /> : <Phone className="w-5 h-5" />}
          </div>
        </div>

        <h3 className="text-xl font-bold text-zinc-100 mb-1">{activeCall.caller.fullName}</h3>
        <p className="text-zinc-400 text-sm mb-8">Incoming {activeCall.callType} call...</p>

        <div className="flex gap-8 w-full justify-center">
          {/* Decline Button */}
          <button
            onClick={rejectCall}
            className="w-14 h-14 bg-rose-600 hover:bg-rose-700 active:scale-95 transition rounded-full flex items-center justify-center text-white shadow-lg shadow-rose-950/40"
          >
            <PhoneOff className="w-6 h-6" />
          </button>

          {/* Accept Button */}
          <button
            onClick={acceptCall}
            className="w-14 h-14 bg-emerald-600 hover:bg-emerald-700 active:scale-95 transition rounded-full flex items-center justify-center text-white shadow-lg shadow-emerald-950/40"
          >
            <Phone className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
