import mongoose from 'mongoose';

const otpStoreSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    otp: {
      type: String,
      required: true,
    },
    expiresAt: {
      type: Date,
      required: true,
      // TTL index: MongoDB auto-deletes expired OTP docs
      index: { expires: 0 },
    },
  },
  { timestamps: false }
);

const OtpStore = mongoose.model('OtpStore', otpStoreSchema);
export default OtpStore;
