import { Router } from 'express';
import { createApplication,
    getApplications,
    getApplication,
    updateApplication,
    deleteApplication,
    updateStatus } 
    from '../controllers/application.controller.js';
import { protect } from '../middleware/auth.middleware.js';

const router = Router();

router.post("/", protect, createApplication);
router.get("/", protect, getApplications);
router.get("/:id", protect, getApplication);
router.put("/:id", protect, updateApplication);
router.delete("/:id", protect, deleteApplication);
router.patch("/:id/status", protect, updateStatus);

export default router;