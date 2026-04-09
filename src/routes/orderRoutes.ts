import express from 'express';
import { createOrder, getOrder, updateOrder, deleteOrder, getOrders } from '../controllers/orderController';
import { authMiddleware } from '../middlewares/authMiddleware';
import { roleMiddleware } from '../middlewares/roleMiddleware';
import { validateOrder } from '../validators/orderValidation';

const router = express.Router();

// Create a new order
router.post('/', authMiddleware, validateOrder, createOrder);

// Get all orders
router.get('/', authMiddleware, roleMiddleware('admin'), getOrders);

// Get a specific order by ID
router.get('/:id', authMiddleware, roleMiddleware('admin'), getOrder);

// Update an order by ID
router.put('/:id', authMiddleware, roleMiddleware('admin'), validateOrder, updateOrder);

// Delete an order by ID
router.delete('/:id', authMiddleware, roleMiddleware('admin'), deleteOrder);

export default router;