import authService from '../services/auth.service.js';

const authController = {
  sendOtp: async (req, res, next) => {
    try {
      const { phone } = req.body;
      const result = await authService.sendOtp(phone);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  verifyOtp: async (req, res, next) => {
    try {
      const { phone, otp } = req.body;
      const result = await authService.verifyOtp(phone, otp);
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  getMe: async (req, res, next) => {
    try {
      const user = await authService.getMe(req.user._id);
      res.status(200).json({ success: true, user });
    } catch (err) {
      next(err);
    }
  },
};

export default authController;
