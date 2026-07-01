import { getStats, getAnalytics } from "../controllers/dashboard.controller.js"; 
import { protect } from "../middleware/auth.middleware.js";
import { Router } from "express";

const router = Router();
router.get("/stats", protect, getStats);
router.get("/analytics", protect, getAnalytics);

export default router;