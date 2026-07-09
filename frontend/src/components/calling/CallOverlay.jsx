import React, { useEffect, useRef } from "react";
import { useCallStore } from "../../store/useCallStore";
import { Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";

export default function CallOverlay() {
  const {
    callStatus,
    activeCall,
    localStream,
    remoteStream,
    isMuted,
    isCameraOff,
    callDuration,
    endCall,
    toggleMute,
    toggleCamera,
  } = useCallStore();

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);

  useEffect(() => {
    if (localStream && localVideoRef.current) {
      localVideoRef.current.srcObject = localStream;
    }
  }, [localStream, callStatus]);

  useEffect(() => {
    if (remoteStream && remoteVideoRef.current) {
      remoteVideoRef.current.srcObject = remoteStream;
    }
  }, [remoteStream, callStatus]);

  if (callStatus === "idle" || callStatus === "incoming") return null;

  const formatDuration = (secs) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="fixed inset-0 bg-zinc-950/95 backdrop-blur-md z-[9998] flex flex-col items-center justify-between p-6">
      {/* Header Info */}
      <div className="flex flex-col items-center text-center mt-12 z-10">
        <h3 className="text-2xl font-bold text-zinc-100 mb-2">
          {activeCall?.caller.fullName === "Me" || activeCall?.caller._id === undefined
            ? activeCall?.receiver?.fullName || "Chat Partner"
            : activeCall?.caller.fullName}
        </h3>
        <p className="text-emerald-500 font-medium text-sm animate-pulse">
          {callStatus === "ringing" ? "Ringing..." : formatDuration(callDuration)}
        </p>
      </div>

      {/* Video Screens Section */}
      <div className="relative w-full max-w-2xl aspect-video bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden flex items-center justify-center my-6 shadow-2xl">
        {/* Remote Video Stream (Main view) */}
        {activeCall?.callType === "video" && callStatus === "connected" && remoteStream ? (
          <video
            ref={remoteVideoRef}
            autoPlay
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center gap-4">
            <img
              src={activeCall?.caller.profilePic || "/avatar.png"}
              alt="Avatar"
              className="w-32 h-32 rounded-full border-4 border-zinc-800 object-cover shadow-lg"
            />
            {callStatus === "ringing" && <p className="text-zinc-500 text-sm">Connecting peer-to-peer stream...</p>}
          </div>
        )}

        {/* Local Video Stream (PIP view) */}
        {activeCall?.callType === "video" && localStream && (
          <div className="absolute bottom-4 right-4 w-40 aspect-video bg-zinc-800 border-2 border-zinc-700 rounded-xl overflow-hidden shadow-xl z-20">
            <video
              ref={localVideoRef}
              autoPlay
              playsInline
              muted
              className="w-full h-full object-cover scale-x-[-1]"
            />
          </div>
        )}
      </div>

      {/* Controller Buttons Bar */}
      <div className="flex items-center gap-8 mb-12 bg-zinc-900/60 border border-zinc-800/80 px-8 py-4 rounded-full backdrop-blur-md z-10">
        {/* Mute Toggler */}
        <button
          onClick={toggleMute}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition active:scale-95 ${
            isMuted ? "bg-rose-500 text-white" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
          }`}
        >
          {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
        </button>

        {/* Hang Up Button */}
        <button
          onClick={endCall}
          className="w-14 h-14 bg-rose-600 hover:bg-rose-700 active:scale-95 transition rounded-full flex items-center justify-center text-white shadow-lg shadow-rose-950/40"
        >
          <PhoneOff className="w-6 h-6" />
        </button>

        {/* Camera Toggler */}
        {activeCall?.callType === "video" && (
          <button
            onClick={toggleCamera}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition active:scale-95 ${
              isCameraOff ? "bg-rose-500 text-white" : "bg-zinc-800 hover:bg-zinc-700 text-zinc-300"
            }`}
          >
            {isCameraOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
          </button>
        )}
      </div>
    </div>
  );
}
