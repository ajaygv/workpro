import express from 'express';
import { createSalary, getMySalaries, updateSalary, deleteSalary } from '../controllers/salary.controller.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorize } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.post('/', protect, authorize('admin', 'hr'), createSalary);
router.get('/me', protect, getMySalaries); // ✅ Keep one /me route
router.put('/:id', protect, authorize('admin', 'hr'), updateSalary);
router.delete('/:id', protect, authorize('admin'), deleteSalary);

export default router;
