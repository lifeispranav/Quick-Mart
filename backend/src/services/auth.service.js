import authRepository from '../repositories/auth.repository.js';
import userRepository from '../repositories/user.repository.js';
import jwt from 'jsonwebtoken';

const OTP_TTL_MINUTES = 5;

const authService = {
  /**
   * Generates, stores, and sends an OTP (simulated via console log).
   */
  sendOtp: async (phone) => {
    // In production, use crypto.randomInt or similar.
    const otp = process.env.OTP_CONSTANT || '123456';
    const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000);

    // Upsert OTP for this phone
    await authRepository.upsertOtp(phone, otp, expiresAt);

    console.log(`📱 [SIMULATED SMS] OTP for ${phone}: ${otp}`);
    return { message: `OTP sent to ${phone} (use ${otp} for testing)` };
  },

  /**
   * Verifies OTP, creates or finds the user, and returns a JWT.
   */
  verifyOtp: async (phone, otp) => {
    const storedOtp = await authRepository.findOtpByPhone(phone);

    if (!storedOtp) {
      const err = new Error('OTP not found or expired. Please request a new one.');
      err.statusCode = 400;
      throw err;
    }

    if (storedOtp.otp !== otp) {
      const err = new Error('Invalid OTP');
      err.statusCode = 400;
      throw err;
    }

    if (storedOtp.expiresAt < new Date()) {
      await authRepository.deleteOtpByPhone(phone);
      const err = new Error('OTP expired');
      err.statusCode = 400;
      throw err;
    }

    // OTP is valid. Find or create user.
    let user = await userRepository.findByPhone(phone);

    if (!user) {
      user = await userRepository.create({ phone, name: `User_${phone.slice(-4)}` });
    }

    // Clear OTP
    await authRepository.deleteOtpByPhone(phone);

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    return {
      token,
      user: {
        _id: user._id,
        phone: user.phone,
        name: user.name,
        role: user.role,
      },
    };
  },

  getMe: async (userId) => {
    const user = await User.findById(userId).select('-__v').lean();
    if (!user) {
      const err = new Error('User not found');
      err.statusCode = 404;
      throw err;
    }
    return user;
  },
};

export default authService;
