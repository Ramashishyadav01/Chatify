import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getMessages,
  getUsersForSidebar,
  sendMessage,
  deleteMessageForMe,
  deleteMessageForEveryone,
} from "../controllers/message.controller.js";

const router = express.Router();

router.get("/users", protectRoute, getUsersForSidebar);
router.get("/:id", protectRoute, getMessages);
router.post("/send/:id", protectRoute, sendMessage);
router.put("/:id/delete-me", protectRoute, deleteMessageForMe);
router.put("/:id/delete-everyone", protectRoute, deleteMessageForEveryone);

export default router;