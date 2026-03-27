import express from "express";
import { getBooths, createBooth, updateBooth, deleteBooth } from "../controllers/boothController.js";

const router = express.Router();

router.get("/", getBooths);
router.post("/", createBooth);
router.put("/:id", updateBooth);
router.delete("/:id", deleteBooth);

export default router;