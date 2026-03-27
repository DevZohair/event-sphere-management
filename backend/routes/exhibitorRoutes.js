import express from 'express';
import { applyForExpo, getAllExhibitors, getMyApplications, updateExhibitorApplication, deleteExhibitor } from '../controllers/exhibitorController.js';
import { protect } from "../middleware/authMiddleware.js"

const router = express.Router();

router.post("/apply", protect, applyForExpo);
router.get("/", protect, getAllExhibitors);
router.get("/my", protect, getMyApplications);
router.put("/:id", updateExhibitorApplication);
router.delete("/:id", deleteExhibitor);

export default router;