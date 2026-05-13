import { Router } from 'express';
import { cartController } from '../controllers/cartController';
import { authenticateJWT } from '../middlewares/auth';

const router = Router();

router.get('/', authenticateJWT, (req, res) => cartController.getCart(req, res));
router.post('/items', authenticateJWT, (req, res) => cartController.addItem(req, res));
router.put('/items', authenticateJWT, (req, res) => cartController.updateItem(req, res));
router.delete('/items', authenticateJWT, (req, res) => cartController.removeItem(req, res));

export default router;