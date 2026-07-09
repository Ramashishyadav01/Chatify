import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { protectAdmin } from "../middleware/admin.middleware.js";
import {
  getAdminStats,
  getAdminUsers,
  adminBlockUser,
  adminUnblockUser,
  adminDeleteUser,
  getAdminGroups,
  adminDeleteGroup,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.use(protectRoute);
router.use(protectAdmin);

router.get("/stats", getAdminStats);
router.get("/users", getAdminUsers);
router.put("/users/:id/block", adminBlockUser);
router.put("/users/:id/unblock", adminUnblockUser);
router.delete("/users/:id", adminDeleteUser);
router.get("/groups", getAdminGroups);
router.delete("/groups/:id", adminDeleteGroup);

export default router;
