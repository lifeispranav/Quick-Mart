import { Router } from 'express';
import orderController from '../../../controllers/order.controller.js';
import auth from '../../../middlewares/auth.js';
import validate from '../../../middlewares/validate.js';
import { createOrderSchema, payOrderSchema } from '../../../validations/order.validation.js';

const router = Router();

router.post('/', auth, validate({ body: createOrderSchema }), orderController.createAsync);
router.post('/:id/pay', auth, validate({ body: payOrderSchema }), orderController.payOrder);
router.get('/', auth, orderController.getMyOrders);
router.get('/:id', orderController.getById);

export default router;
