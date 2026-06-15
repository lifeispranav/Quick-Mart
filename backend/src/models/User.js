import mongoose from 'mongoose';

const purchasePatternSchema = new mongoose.Schema(
  {
    availWeight: { type: Number, default: 0.5, min: 0, max: 1 },
    ratingWeight: { type: Number, default: 0.3, min: 0, max: 1 },
    priceWeight: { type: Number, default: 0.2, min: 0, max: 1 },
    totalOrdersUsedForCalc: { type: Number, default: 0 },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: [/^\+?[1-9]\d{9,14}$/, 'Please enter a valid phone number'],
    },
    name: {
      type: String,
      trim: true,
      default: 'Amazon Now User',
    },
    role: {
      type: String,
      enum: ['user', 'admin'],
      default: 'user',
    },
    orderHistory: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Order',
      },
    ],
    // Personalized Zap scoring weights — learned from purchase history
    purchasePattern: {
      type: purchasePatternSchema,
      default: () => ({}),
    },
    savedLifelineIds: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blueprint',
      },
    ],
  },
  {
    timestamps: true,
  }
);

const User = mongoose.model('User', userSchema);
export default User;
