import OtpStore from '../models/OtpStore.js';

class AuthRepository {
  async upsertOtp(phone, otp, expiresAt) {
    return OtpStore.findOneAndUpdate(
      { phone },
      { phone, otp, expiresAt },
      { upsert: true, returnDocument: 'after' }
    );
  }

  async findOtpByPhone(phone) {
    return OtpStore.findOne({ phone });
  }

  async deleteOtpByPhone(phone) {
    return OtpStore.findOneAndDelete({ phone });
  }
}

export default new AuthRepository();
