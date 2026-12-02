import { Router } from 'express';
import { createOrder, getOrders } from '../controllers/orderController.js';
import { optionalAuth } from '../middleware/auth.js';

const router = Router();

router.post('/', optionalAuth, createOrder);
router.get('/', optionalAuth, getOrders);

export default router;
