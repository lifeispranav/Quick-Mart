import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true,
    },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    qty: { type: Number, default: 1, min: 1 },
    imageUrl: { type: String, default: '' },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (arr) => arr.length > 0,
        message: 'Order must have at least one item',
      },
    },
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    status: {
      type: String,
      enum: ['processing', 'dispatched', 'out_for_delivery', 'driver_waiting', 'delivered', 'failed'],
      default: 'processing',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'cod', 'refunded'],
      default: 'pending',
    },
    paymentMethod: {
      type: String,
      enum: ['online', 'cod'],
      default: 'online',
    },
    // Simulated Razorpay IDs
    razorpayOrderId: { type: String, default: null },
    razorpayPaymentId: { type: String, default: null },
    deliveryAddress: {
      type: String,
      default: 'Default Address',
    },
    estimatedDeliveryMinutes: {
      type: Number,
      default: 30,
    },
    // Track weight profile used at time of Zap (for analytics)
    zapWeightsUsed: {
      availWeight: Number,
      ratingWeight: Number,
      priceWeight: Number,
    },
  },
  {
    timestamps: true,
  }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
