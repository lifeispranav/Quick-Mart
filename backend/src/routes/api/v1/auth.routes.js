import { Router } from 'express';
import authController from '../../../controllers/auth.controller.js';
import validate from '../../../middlewares/validate.js';
import auth from '../../../middlewares/auth.js';
import { sendOtpSchema, verifyOtpSchema } from '../../../validations/auth.validation.js';

const router = Router();

router.post('/send-otp', validate({ body: sendOtpSchema }), authController.sendOtp);
router.post('/verify-otp', validate({ body: verifyOtpSchema }), authController.verifyOtp);
router.get('/me', auth, authController.getMe);

export default router;
