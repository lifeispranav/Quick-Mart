import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      index: true, // indexed for fast Zap queries
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price cannot be negative'],
    },
    rating: {
      type: Number,
      default: 4.0,
      min: 0,
      max: 5,
    },
    // 0–1 float: composite of stock level × proximity factor
    availabilityScore: {
      type: Number,
      default: 0.8,
      min: 0,
      max: 1,
    },
    deliverySpeedMinutes: {
      type: Number,
      default: 30,
      min: 1,
    },
    imageUrl: {
      type: String,
      default: '',
    },
    brand: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    // Pre-computed normalized price for faster Zap scoring
    // Populated by seed or updated on price changes
    _normalizedPrice: {
      type: Number,
      default: 0.5,
    },
  },
  {
    timestamps: true,
  }
);

// Compound index for Zap engine queries
productSchema.index({ category: 1, isActive: 1 });

const Product = mongoose.model('Product', productSchema);
export default Product;
