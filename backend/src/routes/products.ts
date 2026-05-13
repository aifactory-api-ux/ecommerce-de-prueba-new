import { Router } from 'express';
import { productController } from '../controllers/productController';
import { authenticateJWT, requireAdmin } from '../middlewares/auth';

const router = Router();

router.get('/', (req, res) => productController.getProducts(req, res));
router.get('/:id', (req, res) => productController.getProductById(req, res));
router.post('/', authenticateJWT, requireAdmin, (req, res) => productController.createProduct(req, res));
router.put('/:id', authenticateJWT, requireAdmin, (req, res) => productController.updateProduct(req, res));
router.delete('/:id', authenticateJWT, requireAdmin, (req, res) => productController.deleteProduct(req, res));

export default router;