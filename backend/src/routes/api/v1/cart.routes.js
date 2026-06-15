import { Router } from 'express';
import cartController from '../../../controllers/cart.controller.js';
import validate from '../../../middlewares/validate.js';
import optionalAuth from '../../../middlewares/optionalAuth.js';
import { zapSchema, aiParseSchema } from '../../../validations/cart.validation.js';

const router = Router();

router.post('/zap', optionalAuth, validate({ body: zapSchema }), cartController.zap);
router.post('/ai-parse', validate({ body: aiParseSchema }), cartController.aiParse);

export default router;
