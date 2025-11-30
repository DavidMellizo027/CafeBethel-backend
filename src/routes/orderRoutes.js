import express from 'express';
import { createOrder, getOrders, updateOrderStatus} from '../controllers/orderController.js';
import { protect, authorize } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', protect, createOrder);
router.get('/', protect, getOrders);
router.put('/:id', protect, authorize('admin', 'cocina'),updateOrderStatus);

export default router;