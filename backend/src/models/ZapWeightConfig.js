import mongoose from 'mongoose';

const zapWeightConfigSchema = new mongoose.Schema(
  {
    // "global" = admin-set defaults, "user" = per-user override
    scope: {
      type: String,
      enum: ['global', 'user'],
      required: true,
      default: 'global',
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    availWeight: {
      type: Number,
      default: 0.5,
      min: 0,
      max: 1,
    },
    ratingWeight: {
      type: Number,
      default: 0.3,
      min: 0,
      max: 1,
    },
    priceWeight: {
      type: Number,
      default: 0.2,
      min: 0,
      max: 1,
    },
    // Note: weights should sum to 1.0 — validated in service layer
  },
  {
    timestamps: true,
  }
);

// Only one global config allowed
zapWeightConfigSchema.index(
  { scope: 1, userId: 1 },
  { unique: true, partialFilterExpression: { scope: 'global' } }
);

const ZapWeightConfig = mongoose.model('ZapWeightConfig', zapWeightConfigSchema);
export default ZapWeightConfig;
