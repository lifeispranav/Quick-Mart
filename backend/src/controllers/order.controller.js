import orderService from '../services/order.service.js';

const orderController = {
  createAsync: async (req, res, next) => {
    try {
      const { items, totalAmount } = req.body;
      const order = await orderService.createAsync({
        userId: req.user._id,
        items,
        totalAmount,
      });

      // Order created immediately as pending payment, processing delivery.
      res.status(201).json({
        success: true,
        message: 'Order processing! Please complete payment.',
        order: {
          _id: order._id,
          status: order.status,
          paymentStatus: order.paymentStatus,
          totalAmount: order.totalAmount,
        },
      });
    } catch (err) {
      next(err);
    }
  },

  payOrder: async (req, res, next) => {
    try {
      const { paymentMethod } = req.body;
      const order = await orderService.payOrder(req.params.id, req.user._id, paymentMethod);
      res.status(200).json({ success: true, message: 'Payment updated', order });
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const order = await orderService.getById(req.params.id);
      res.status(200).json({ success: true, order });
    } catch (err) {
      next(err);
    }
  },

  getMyOrders: async (req, res, next) => {
    try {
      const orders = await orderService.getUserOrders(req.user._id);
      res.status(200).json({ success: true, orders });
    } catch (err) {
      next(err);
    }
  },
};

export default orderController;
