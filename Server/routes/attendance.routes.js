import express from "express";
import { 
  createAttendance, 
  getMyAttendance, 
  updateAttendance, 
  deleteAttendance 
} from "../controllers/attendance.controllers.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Create attendance record
router.post("/", protect, createAttendance);

// Get attendance for logged-in user
router.get("/me", protect, getMyAttendance);

// Update attendance by ID
router.put("/:id", protect, updateAttendance);

// Delete attendance by ID
router.delete("/:id", protect, deleteAttendance);

export default router;
