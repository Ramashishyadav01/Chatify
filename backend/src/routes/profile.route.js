import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getProfileDetails,
  updateProfile,
  updatePrivacySettings,
  blockUser,
  unblockUser,
  updateFcmToken,
} from "../controllers/profile.controller.js";

const router = express.Router();

router.get("/", protectRoute, getProfileDetails);
router.put("/update", protectRoute, updateProfile);
router.put("/privacy", protectRoute, updatePrivacySettings);
router.post("/block/:id", protectRoute, blockUser);
router.post("/unblock/:id", protectRoute, unblockUser);
router.post("/fcm-token", protectRoute, updateFcmToken);

export default router;
