import express from 'express';
import { createSalary,getMySalary, getMySalaries, updateSalary, deleteSalary } from '../controllers/salary.controller.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/me', protect, createSalary);
router.get('/me', protect, getMySalaries);

router.post('/', protect, authorize('admin', 'hr'), createSalary);
router.get('/', protect, getMySalaries);
router.put('/:id', protect, authorize('admin', 'hr'), updateSalary);
router.delete('/:id', protect, authorize('admin'), deleteSalary);

router.post("/me", protect, createSalary);  // Save salary for logged in user
router.get("/me", protect, getMySalary);
router.post("/", protect, authorize("admin", "hr"), createSalary);
router.get("/me", protect, getMySalaries);


export default router;
