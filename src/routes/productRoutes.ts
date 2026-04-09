import express from 'express';
import { createProduct, getProductBySlug, updateProduct, deleteProduct, getAllProducts, searchProducts } from '../controllers/productController';
import { authenticate, authorize } from '../middlewares/authMiddleware';
import { validateProductCreation, validateProductUpdate } from '../validators/productValidation';

const router = express.Router();

// Public routes
router.get('/', getAllProducts);
router.get('/search', searchProducts);
router.get('/:slug', getProductBySlug);

// Protected routes
router.use(authenticate);
router.post('/', authorize('seller', 'admin'), validateProductCreation, createProduct);
router.put('/:slug', authorize('seller', 'admin'), validateProductUpdate, updateProduct);
router.delete('/:slug', authorize('seller', 'admin'), deleteProduct);

export default router;