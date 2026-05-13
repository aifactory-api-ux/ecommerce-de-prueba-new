import { Router } from 'express';
import { orderController } from '../controllers/orderController';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();

router.post('/', authenticateJWT, (req, res) => orderController.createOrder(req, res));
router.get('/', authenticateJWT, (req, res) => orderController.getOrders(req, res));
router.get('/:id', authenticateJWT, (req, res) => orderController.getOrderById(req, res));

export default router;