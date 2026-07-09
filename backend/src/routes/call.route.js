import express from "express";
import { protectRoute } from "../middleware/auth.middleware.js";
import { initiateCallLog, endCallLog, getCallHistory } from "../controllers/call.controller.js";

const router = express.Router();

router.use(protectRoute);

router.post("/", initiateCallLog);
router.put("/:id", endCallLog);
router.get("/history", getCallHistory);

export default router;
