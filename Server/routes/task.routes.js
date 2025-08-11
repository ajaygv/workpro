import express from "express"; // ✅ Import express first
import { getTasks, createTask, updateTask, deleteTask, getMyTasks } from "../controllers/task.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getTasks);       // All tasks
router.get("/me", protect, getMyTasks);   // Only logged-in user's tasks
router.post("/", protect, createTask);
router.put("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
