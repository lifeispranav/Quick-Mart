import { Router } from 'express';
import auth from '../../../middlewares/auth.js';
import adminGuard from '../../../middlewares/adminGuard.js';
import validate from '../../../middlewares/validate.js';
import productController from '../../../controllers/product.controller.js';
import blueprintController from '../../../controllers/blueprint.controller.js';
import adminController from '../../../controllers/admin.controller.js';
import { updateZapWeightSchema } from '../../../validations/admin.validation.js';

const router = Router();

// All admin routes require auth + admin role
router.use(auth, adminGuard);

// ─── Products ────────────────────────────────────────────────────────────────
router.post('/products', productController.create);
router.put('/products/:id', productController.update);
router.delete('/products/:id', productController.delete);

// ─── Blueprints ───────────────────────────────────────────────────────────────
router.post('/blueprints', blueprintController.create);
router.put('/blueprints/:id', blueprintController.update);
router.delete('/blueprints/:id', blueprintController.delete);

// ─── Zap Weight Config ───────────────────────────────────────────────────────
router.get('/weights/global', adminController.getGlobalWeights);
router.put('/weights/global', validate({ body: updateZapWeightSchema }), adminController.updateGlobalWeights);
router.put('/weights/user/:userId', validate({ body: updateZapWeightSchema }), adminController.updateUserWeights);

// ─── Users ───────────────────────────────────────────────────────────────────
router.get('/users', adminController.getUsers);
router.get('/users/:id', adminController.getUserById);

// ─── Orders ──────────────────────────────────────────────────────────────────
router.get('/orders', adminController.getOrders);

// ─── Dashboard Stats ─────────────────────────────────────────────────────────
router.get('/stats', adminController.getDashboardStats);

export default router;
