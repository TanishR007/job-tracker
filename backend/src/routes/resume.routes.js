import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { matchResume } from "../controllers/resume.controller.js";

const router = Router();

router.post("/match", protect, upload.single("resume"), matchResume);

export default router;