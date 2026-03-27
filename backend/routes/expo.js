import express from "express";
import {
  createExpo,
  getExpos,
  getExpo,
  updateExpo,
  deleteExpo,
} from "../controllers/expoController.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Routes for Expo Management
router.post("/", upload.single("theme"), createExpo);        // Create Expo
router.get("/", getExpos);                                   // Get All Expos
router.get("/:id", getExpo);                                 // Get Single Expo
router.put("/:id", upload.single("theme"), updateExpo);      // Update Expo
router.delete("/:id", deleteExpo);                           // Delete Expo

export default router;