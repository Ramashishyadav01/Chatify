import User from "../models/User.model.js";
import cloudinary from "../lib/cloudinary.js";
import { ENV } from "../lib/env.js";

// 1. Get user profile details (inc. privacy & blocked users)
export const getProfileDetails = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("blockedUsers", "fullName email profilePic");
    res.status(200).json(user);
  } catch (error) {
    console.error("Error in getProfileDetails:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 2. Update profile (fullName and DP via Cloudinary / fallback)
export const updateProfile = async (req, res) => {
  try {
    const { fullName, profilePic } = req.body;
    const userId = req.user._id;

    const updates = {};
    if (fullName) updates.fullName = fullName;

    if (profilePic) {
      const isCloudinaryConfigured =
        ENV.CLOUDINARY_CLOUD_NAME &&
        ENV.CLOUDINARY_CLOUD_NAME !== "your_cloudinary_cloud_name" &&
        ENV.CLOUDINARY_API_KEY &&
        ENV.CLOUDINARY_API_KEY !== "your_cloudinary_api_key" &&
        ENV.CLOUDINARY_API_SECRET &&
        ENV.CLOUDINARY_API_SECRET !== "your_cloudinary_api_secret";

      if (isCloudinaryConfigured) {
        try {
          const uploadResponse = await cloudinary.uploader.upload(profilePic);
          updates.profilePic = uploadResponse.secure_url;
        } catch (cloudErr) {
          console.error("Cloudinary upload error, using raw image fallback:", cloudErr.message);
          updates.profilePic = profilePic;
        }
      } else {
        // Fallback to storing image data directly when Cloudinary credentials are not set
        updates.profilePic = profilePic;
      }
    }

    const updatedUser = await User.findByIdAndUpdate(userId, updates, { new: true }).select("-password");
    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in updateProfile:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 3. Update privacy settings
export const updatePrivacySettings = async (req, res) => {
  try {
    const { showLastSeen, showProfilePic, showOnlineStatus } = req.body;
    const userId = req.user._id;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      {
        $set: {
          "privacySettings.showLastSeen": showLastSeen,
          "privacySettings.showProfilePic": showProfilePic,
          "privacySettings.showOnlineStatus": showOnlineStatus,
        },
      },
      { new: true }
    ).select("-password");

    res.status(200).json(updatedUser);
  } catch (error) {
    console.error("Error in updatePrivacySettings:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 4. Block a user
export const blockUser = async (req, res) => {
  try {
    const { id: userToBlockId } = req.params;
    const myId = req.user._id;

    if (userToBlockId === myId.toString()) {
      return res.status(400).json({ message: "You cannot block yourself" });
    }

    const userToBlock = await User.findById(userToBlockId);
    if (!userToBlock) {
      return res.status(404).json({ message: "User to block not found" });
    }

    // Add to blocked list if not already there
    const updatedUser = await User.findByIdAndUpdate(
      myId,
      { $addToSet: { blockedUsers: userToBlockId } },
      { new: true }
    )
      .select("-password")
      .populate("blockedUsers", "fullName email profilePic");

    res.status(200).json({ message: "User blocked successfully", user: updatedUser });
  } catch (error) {
    console.error("Error in blockUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 5. Unblock a user
export const unblockUser = async (req, res) => {
  try {
    const { id: userToUnblockId } = req.params;
    const myId = req.user._id;

    const updatedUser = await User.findByIdAndUpdate(
      myId,
      { $pull: { blockedUsers: userToUnblockId } },
      { new: true }
    )
      .select("-password")
      .populate("blockedUsers", "fullName email profilePic");

    res.status(200).json({ message: "User unblocked successfully", user: updatedUser });
  } catch (error) {
    console.error("Error in unblockUser:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// 6. Save or update FCM Token
export const updateFcmToken = async (req, res) => {
  try {
    const { fcmToken } = req.body;
    const userId = req.user._id;

    await User.findByIdAndUpdate(userId, { fcmToken });
    res.status(200).json({ message: "FCM Token updated successfully" });
  } catch (error) {
    console.error("Error in updateFcmToken:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
