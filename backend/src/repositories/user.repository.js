import User from '../models/User.js';

class UserRepository {
  async findByPhone(phone) {
    return User.findOne({ phone });
  }

  async create(userData) {
    return User.create(userData);
  }

  async findById(id) {
    return User.findById(id);
  }

  async findByIdWithOrders(id) {
    return User.findById(id).populate('orderHistory');
  }

  async updateById(id, updateData) {
    return User.findByIdAndUpdate(id, updateData, { returnDocument: 'after' });
  }

  async addOrderToUser(userId, orderId) {
    return User.findByIdAndUpdate(
      userId,
      { $push: { orderHistory: orderId } },
      { returnDocument: 'after' }
    );
  }

  async findAll(skip, limit) {
    return User.find().select('-__v').skip(skip).limit(limit).lean();
  }

  async countAll() {
    return User.countDocuments();
  }
}

export default new UserRepository();
