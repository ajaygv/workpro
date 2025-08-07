import express from 'express';
import { getAllUsers } from '../controllers/user.controller.js';
import { allowRoles } from '../middleware/roleMiddleware.js';
import { verifyTokenMiddleware } from '../middleware/authMiddleware.js';
const router = express.Router();

router.get('/', verifyTokenMiddleware, allowRoles('admin'), getAllUsers);


export default router;
