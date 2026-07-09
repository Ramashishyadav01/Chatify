import React, { useState } from "react";
import { useAuthStore } from "../store/useAuthStore";
import { User, Shield, Bell, Camera, UserMinus } from "lucide-react";

export default function SettingsPage() {
  const { authUser, updateProfile, updatePrivacy, unblockUser } = useAuthStore();
  const [fullName, setFullName] = useState(authUser?.fullName || "");
  const [profilePic, setProfilePic] = useState("");
  
  const [showLastSeen, setShowLastSeen] = useState(authUser?.privacySettings?.showLastSeen ?? true);
  const [showProfilePic, setShowProfilePic] = useState(authUser?.privacySettings?.showProfilePic ?? true);
  const [showOnlineStatus, setShowOnlineStatus] = useState(authUser?.privacySettings?.showOnlineStatus ?? true);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [pushEnabled, setPushEnabled] = useState(true);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfilePic(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    await updateProfile({ fullName, profilePic: profilePic || undefined });
  };

  const handlePrivacyChange = async (type, val) => {
    const updated = {
      showLastSeen: type === "lastSeen" ? val : showLastSeen,
      showProfilePic: type === "profilePic" ? val : showProfilePic,
      showOnlineStatus: type === "onlineStatus" ? val : showOnlineStatus,
    };
    if (type === "lastSeen") setShowLastSeen(val);
    if (type === "profilePic") setShowProfilePic(val);
    if (type === "onlineStatus") setShowOnlineStatus(val);

    await updatePrivacy(updated);
  };

  return (
    <div className="flex-1 overflow-y-auto bg-zinc-950 p-6 md:p-12 text-zinc-100">
      <div className="max-w-4xl mx-auto space-y-8">
        <h1 className="text-3xl font-extrabold tracking-tight">Settings</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Profile Details Edit Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-500" /> Profile Picture & Name
            </h2>

            <form onSubmit={handleProfileSubmit} className="space-y-6">
              <div className="flex flex-col items-center gap-4">
                <div className="relative group">
                  <img
                    src={profilePic || authUser?.profilePic || "/avatar.png"}
                    alt="Profile Avatar"
                    className="w-32 h-32 rounded-full object-cover border-4 border-zinc-800"
                  />
                  <label className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 cursor-pointer transition">
                    <Camera className="w-8 h-8 text-white" />
                    <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                  </label>
                </div>
                <span className="text-zinc-500 text-xs">Click image to upload new profile photo</span>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-400">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-zinc-100 focus:outline-none focus:border-emerald-500 transition"
                  placeholder="Your full name"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] transition font-bold py-3 rounded-xl text-white shadow-lg"
              >
                Save Changes
              </button>
            </form>
          </div>

          {/* Privacy Settings Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-500" /> Privacy Toggles
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div>
                  <h4 className="font-semibold">Show Last Seen</h4>
                  <p className="text-zinc-500 text-xs">Let others see when you were last active</p>
                </div>
                <input
                  type="checkbox"
                  checked={showLastSeen}
                  onChange={(e) => handlePrivacyChange("lastSeen", e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-emerald-600 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div>
                  <h4 className="font-semibold">Show Profile Picture</h4>
                  <p className="text-zinc-500 text-xs">Allow everyone to view your display picture</p>
                </div>
                <input
                  type="checkbox"
                  checked={showProfilePic}
                  onChange={(e) => handlePrivacyChange("profilePic", e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-emerald-600 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between pb-1">
                <div>
                  <h4 className="font-semibold">Show Online Status</h4>
                  <p className="text-zinc-500 text-xs">Let contacts know when you are currently online</p>
                </div>
                <input
                  type="checkbox"
                  checked={showOnlineStatus}
                  onChange={(e) => handlePrivacyChange("onlineStatus", e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-emerald-600 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Blocked Users Settings Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <UserMinus className="w-5 h-5 text-rose-500" /> Manage Blocked Users
            </h2>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {authUser?.blockedUsers && authUser.blockedUsers.length > 0 ? (
                authUser.blockedUsers.map((user) => (
                  <div key={user._id} className="flex items-center justify-between bg-zinc-850 p-3 rounded-xl border border-zinc-800">
                    <div className="flex items-center gap-3">
                      <img src={user.profilePic || "/avatar.png"} alt={user.fullName} className="w-10 h-10 rounded-full object-cover" />
                      <div>
                        <h4 className="font-bold text-sm">{user.fullName}</h4>
                        <p className="text-zinc-500 text-xs">{user.email}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => unblockUser(user._id)}
                      className="text-rose-500 hover:text-rose-400 text-xs font-semibold px-3 py-1 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition"
                    >
                      Unblock
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-zinc-500 text-sm py-4 text-center">No blocked users</p>
              )}
            </div>
          </div>

          {/* Notifications Card */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-xl space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Bell className="w-5 h-5 text-emerald-500" /> Notification Settings
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <div>
                  <h4 className="font-semibold">Sound Notifications</h4>
                  <p className="text-zinc-500 text-xs">Play audible alerts for incoming messages</p>
                </div>
                <input
                  type="checkbox"
                  checked={soundEnabled}
                  onChange={(e) => setSoundEnabled(e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-emerald-600 focus:ring-emerald-500"
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold">Browser Push Notifications</h4>
                  <p className="text-zinc-500 text-xs">Receive notifications when app is in background</p>
                </div>
                <input
                  type="checkbox"
                  checked={pushEnabled}
                  onChange={(e) => setPushEnabled(e.target.checked)}
                  className="w-5 h-5 rounded border-zinc-700 text-emerald-600 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
