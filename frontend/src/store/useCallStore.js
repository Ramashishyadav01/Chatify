import { create } from "zustand";
import Peer from "simple-peer";
import { useAuthStore } from "./useAuthStore";
import { axiosInstance } from "../lib/axios";
import toast from "react-hot-toast";

let callTimer = null;

export const useCallStore = create((set, get) => ({
  localStream: null,
  remoteStream: null, // For 1-on-1 call
  remoteStreams: {}, // For group call: { [socketId]: { userId, stream } }
  peers: {}, // For group call: { [socketId]: PeerInstance }
  callStatus: "idle", // 'idle' | 'ringing' | 'incoming' | 'connected'
  activeCall: null, // { caller, receiver, callType, callId, isGroup, chatId }
  isMuted: false,
  isCameraOff: false,
  callDuration: 0,

  initiateCall: async (receiverId, callType, isGroup = false, chatId = null) => {
    const socket = useAuthStore.getState().socket;
    const myProfile = useAuthStore.getState().authUser;
    if (!socket) return;

    try {
      // 1. Log calling start in DB
      const res = await axiosInstance.post("/calls", {
        receiverId: isGroup ? null : receiverId,
        callType,
        isGroupCall: isGroup,
        chat: chatId,
      });

      const callData = {
        caller: myProfile,
        receiver: isGroup ? null : { _id: receiverId },
        callType,
        callId: res.data._id,
        isGroup,
        chatId,
      };

      set({
        callStatus: "ringing",
        activeCall: callData,
      });

      // Play calling sound
      const ringtone = new Audio("/sounds/calling.mp3");
      ringtone.loop = true;
      ringtone.play().catch((e) => console.log("Audio play blocked", e));
      get().ringtone = ringtone;

      // 2. Start capturing local stream
      await get().getLocalStream(callType === "video");

      if (isGroup) {
        // Emit group call join
        socket.emit("joinGroupCall", { chatId });
        set({ callStatus: "connected" });
        get().startDurationTimer();
      } else {
        // Emit 1-on-1 call initiate
        socket.emit("callInitiate", {
          caller: myProfile,
          receiver: receiverId,
          callType,
          callId: res.data._id,
        });
      }
    } catch (error) {
      toast.error("Failed to start call");
      get().endCall();
    }
  },

  handleIncomingCall: ({ caller, callType, callId }) => {
    // Play incoming call sound
    const ringtone = new Audio("/sounds/calling.mp3");
    ringtone.loop = true;
    ringtone.play().catch((e) => console.log("Audio play blocked", e));
    get().ringtone = ringtone;

    set({
      callStatus: "incoming",
      activeCall: {
        caller,
        callType,
        callId,
        isGroup: false,
      },
    });
  },

  acceptCall: async () => {
    const { activeCall, ringtone } = get();
    if (!activeCall) return;

    if (ringtone) ringtone.pause();

    try {
      await get().getLocalStream(activeCall.callType === "video");
      set({ callStatus: "connected" });

      const socket = useAuthStore.getState().socket;
      socket.emit("callResponse", {
        targetId: activeCall.caller._id,
        status: "accepted",
        callId: activeCall.callId,
      });

      get().startDurationTimer();

      // Initialize peer connection (as receiver)
      const peer = new Peer({
        initiator: false,
        trickle: false,
        stream: get().localStream,
      });

      peer.on("signal", (signalData) => {
        socket.emit("webrtcSignal", {
          targetId: activeCall.caller._id,
          signalData,
        });
      });

      peer.on("stream", (stream) => {
        set({ remoteStream: stream });
      });

      get().peerInstance = peer;
    } catch (error) {
      toast.error("Could not access camera/mic");
      get().rejectCall();
    }
  },

  rejectCall: () => {
    const { activeCall, ringtone } = get();
    if (ringtone) ringtone.pause();

    if (activeCall) {
      const socket = useAuthStore.getState().socket;
      socket.emit("callResponse", {
        targetId: activeCall.caller._id,
        status: "declined",
        callId: activeCall.callId,
      });
      // Log calling end as declined in DB
      axiosInstance.put(`/calls/${activeCall.callId}`, {
        duration: 0,
        status: "declined",
      });
    }

    get().resetCallState();
  },

  endCall: () => {
    const { activeCall, ringtone, peerInstance, peers, callDuration } = get();
    if (ringtone) ringtone.pause();

    // End tracks
    if (get().localStream) {
      get().localStream.getTracks().forEach((track) => track.stop());
    }

    // End peer connections
    if (peerInstance) peerInstance.destroy();
    Object.values(peers).forEach((p) => p.destroy());

    const socket = useAuthStore.getState().socket;

    if (activeCall) {
      if (activeCall.isGroup) {
        socket.emit("leaveGroupCall", { chatId: activeCall.chatId });
      } else {
        const targetId =
          activeCall.caller._id === useAuthStore.getState().authUser._id
            ? activeCall.receiver._id
            : activeCall.caller._id;

        socket.emit("callEnd", { targetId, callId: activeCall.callId });
      }

      // Save stats to DB
      axiosInstance.put(`/calls/${activeCall.callId}`, {
        duration: callDuration,
        status: callDuration > 0 ? "completed" : "missed",
      });
    }

    get().resetCallState();
  },

  // Peer signaling handlers (Called from Socket event listener)
  handleCallResponse: ({ status, targetId }) => {
    const { ringtone, activeCall } = get();
    if (ringtone) ringtone.pause();

    if (status === "accepted") {
      set({ callStatus: "connected" });
      get().startDurationTimer();

      // Initialize WebRTC as initiator
      const peer = new Peer({
        initiator: true,
        trickle: false,
        stream: get().localStream,
      });

      const socket = useAuthStore.getState().socket;
      peer.on("signal", (signalData) => {
        socket.emit("webrtcSignal", {
          targetId,
          signalData,
        });
      });

      peer.on("stream", (stream) => {
        set({ remoteStream: stream });
      });

      get().peerInstance = peer;
    } else {
      toast.error(status === "busy" ? "User is busy" : "Call declined");
      get().endCall();
    }
  },

  handleSignal: (signalData) => {
    const { peerInstance } = get();
    if (peerInstance) peerInstance.signal(signalData);
  },

  getLocalStream: async (withVideo = true) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: withVideo,
        audio: true,
      });
      set({ localStream: stream });
      return stream;
    } catch (error) {
      console.error("Local stream error:", error);
      throw error;
    }
  },

  toggleMute: () => {
    const { localStream, isMuted } = get();
    if (localStream) {
      localStream.getAudioTracks().forEach((track) => {
        track.enabled = isMuted;
      });
      set({ isMuted: !isMuted });
    }
  },

  toggleCamera: () => {
    const { localStream, isCameraOff } = get();
    if (localStream) {
      localStream.getVideoTracks().forEach((track) => {
        track.enabled = isCameraOff;
      });
      set({ isCameraOff: !isCameraOff });
    }
  },

  startDurationTimer: () => {
    if (callTimer) clearInterval(callTimer);
    set({ callDuration: 0 });
    callTimer = setInterval(() => {
      set((state) => ({ callDuration: state.callDuration + 1 }));
    }, 1000);
  },

  resetCallState: () => {
    if (callTimer) clearInterval(callTimer);
    set({
      localStream: null,
      remoteStream: null,
      remoteStreams: {},
      peers: {},
      callStatus: "idle",
      activeCall: null,
      isMuted: false,
      isCameraOff: false,
      callDuration: 0,
    });
  },

  // ----------------------------------------------
  // 👇 Group call connection establishment (Mesh)
  // ----------------------------------------------
  setupGroupCallListeners: () => {
    const socket = useAuthStore.getState().socket;
    if (!socket) return;

    socket.off("groupPeerJoined");
    socket.off("groupSignal");
    socket.off("groupPeerLeft");
    socket.off("kickedFromCall");

    // Peer joins the group call
    socket.on("groupPeerJoined", ({ peerId, socketId }) => {
      // Create a Peer initiator to send signal to this new peer
      const peer = new Peer({
        initiator: true,
        trickle: false,
        stream: get().localStream,
      });

      peer.on("signal", (signalData) => {
        socket.emit("groupSignal", {
          targetSocketId: socketId,
          signalData,
        });
      });

      peer.on("stream", (stream) => {
        set((state) => ({
          remoteStreams: {
            ...state.remoteStreams,
            [socketId]: { userId: peerId, stream },
          },
        }));
      });

      set((state) => ({
        peers: {
          ...state.peers,
          [socketId]: peer,
        },
      }));
    });

    // Listen to signals from group peers
    socket.on("groupSignal", ({ senderSocketId, senderUserId, signalData }) => {
      const { peers } = get();
      let peer = peers[senderSocketId];

      if (!peer) {
        // Create receiver Peer connection
        peer = new Peer({
          initiator: false,
          trickle: false,
          stream: get().localStream,
        });

        peer.on("signal", (sig) => {
          socket.emit("groupSignal", {
            targetSocketId: senderSocketId,
            signalData: sig,
          });
        });

        peer.on("stream", (stream) => {
          set((state) => ({
            remoteStreams: {
              ...state.remoteStreams,
              [senderSocketId]: { userId: senderUserId, stream },
            },
          }));
        });

        set((state) => ({
          peers: {
            ...state.peers,
            [senderSocketId]: peer,
          },
        }));
      }

      peer.signal(signalData);
    });

    // Handle peer exit
    socket.on("groupPeerLeft", ({ socketId }) => {
      const { peers, remoteStreams } = get();
      if (peers[socketId]) {
        peers[socketId].destroy();
      }

      const updatedPeers = { ...peers };
      delete updatedPeers[socketId];

      const updatedStreams = { ...remoteStreams };
      delete updatedStreams[socketId];

      set({ peers: updatedPeers, remoteStreams: updatedStreams });
    });

    socket.on("kickedFromCall", () => {
      toast.error("You were removed from the call by the administrator");
      get().endCall();
    });
  },
}));
