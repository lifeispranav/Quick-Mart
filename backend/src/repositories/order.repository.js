import Order from '../models/Order.js';

class OrderRepository {
  async create(orderData) {
    return Order.create(orderData);
  }

  async findById(id) {
    return Order.findById(id)
      .populate('userId', 'name phone')
      .populate('items.productId', 'imageUrl')
      .lean();
  }

  async updateStatus(id, updateData) {
    return Order.findByIdAndUpdate(id, updateData, { returnDocument: 'after' });
  }

  async findAll(query, skip, limit) {
    return Order.find(query)
      .populate('userId', 'name phone')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();
  }

  async countAll(query = {}) {
    return Order.countDocuments(query);
  }

  async findByUserId(userId) {
    return Order.find({ userId }).sort({ createdAt: -1 }).lean();
  }

  async aggregateRevenue() {
    return Order.aggregate([
      { $match: { paymentStatus: 'paid' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
  }
}

export default new OrderRepository();
