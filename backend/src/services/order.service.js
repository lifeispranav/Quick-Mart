import orderRepository from '../repositories/order.repository.js';
import userRepository from '../repositories/user.repository.js';
import zapService from './zap.service.js';

const orderService = {
  /**
   * Creates order instantly (201 response) and kicks off payment in background.
   */
  createAsync: async (payload) => {
    const { userId, items, totalAmount, deliveryAddress, zapWeightsUsed } = payload;

    // Simulate realistic delivery sequence (4 to 12 minutes)
    const totalMinutes = Math.floor(Math.random() * 9) + 4; // 4 to 12
    const totalMs = totalMinutes * 60 * 1000;

    const order = await orderRepository.create({
      userId,
      items,
      totalAmount,
      deliveryAddress: deliveryAddress || 'Default Address',
      status: 'processing',
      paymentStatus: 'pending',
      paymentMethod: 'online',
      zapWeightsUsed,
      // Simulate instant Razorpay order creation
      razorpayOrderId: `order_${Date.now()}`,
      estimatedDeliveryMinutes: totalMinutes,
    });

    // Add to user's order history
    await userRepository.addOrderToUser(userId, order._id);
    
    // Status timeline fractions:
    // 30 seconds -> dispatched (Packed & Ready)
    // 30% -> out_for_delivery
    // 85% -> driver_waiting
    // 100% -> delivered
    
    setTimeout(() => orderRepository.updateStatus(order._id, { status: 'dispatched' }), 30000);
    setTimeout(() => orderRepository.updateStatus(order._id, { status: 'out_for_delivery' }), totalMs * 0.30);
    setTimeout(() => orderRepository.updateStatus(order._id, { status: 'driver_waiting' }), totalMs * 0.85);
    setTimeout(() => {
      // Auto-fallback to COD if payment is still pending when delivered
      orderRepository.findById(order._id).then(o => {
        if (o && o.paymentStatus === 'pending') {
          orderRepository.updateStatus(order._id, { status: 'delivered', paymentStatus: 'cod' });
        } else if (o) {
          orderRepository.updateStatus(order._id, { status: 'delivered' });
        }
      });
    }, totalMs);

    return order;
  },

  payOrder: async (orderId, userId, paymentMethod) => {
    const order = await orderRepository.findById(orderId);
    
    if (!order) {
      const err = new Error('Order not found');
      err.statusCode = 404;
      throw err;
    }
    
    if (
      order.userId?.toString() !== userId.toString() && 
      order.userId?._id?.toString() !== userId.toString()
    ) {
      const err = new Error('Unauthorized');
      err.statusCode = 403;
      throw err;
    }

    const paymentStatus = paymentMethod === 'cod' ? 'pending' : 'paid';
    return orderRepository.updateStatus(orderId, { paymentMethod, paymentStatus });
  },

  getById: async (id) => {
    const order = await orderRepository.findById(id);
    if (!order) {
      const err = new Error('Order not found');
      err.statusCode = 404;
      throw err;
    }
    return order;
  },

  getUserOrders: async (userId) => {
    return orderRepository.findByUserId(userId);
  },

  getAllOrders: async ({ status, page = 1, limit = 20 } = {}) => {
    const filter = {};
    if (status) filter.status = status;
    const skip = (page - 1) * limit;
    return orderRepository.findAll(filter, skip, limit);
  },
};

export default orderService;
