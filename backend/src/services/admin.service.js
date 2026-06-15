import zapRepository from '../repositories/zap.repository.js';
import userRepository from '../repositories/user.repository.js';
import orderRepository from '../repositories/order.repository.js';
import productRepository from '../repositories/product.repository.js';
import blueprintRepository from '../repositories/blueprint.repository.js';

const adminService = {
  // ─── Zap Weight Config ───────────────────────────────────────────────────────
  getGlobalWeights: async () => {
    let config = await zapRepository.getGlobalConfig();
    if (!config) {
      config = { scope: 'global', availWeight: 0.5, ratingWeight: 0.3, priceWeight: 0.2 };
    }
    return config;
  },

  updateGlobalWeights: async (availWeight, ratingWeight, priceWeight) => {
    return zapRepository.updateGlobalConfig(availWeight, ratingWeight, priceWeight);
  },

  updateUserWeights: async (userId, availWeight, ratingWeight, priceWeight) => {
    return userRepository.updateById(userId, {
      'purchasePattern.availWeight': availWeight,
      'purchasePattern.ratingWeight': ratingWeight,
      'purchasePattern.priceWeight': priceWeight,
    });
  },

  // ─── Users ───────────────────────────────────────────────────────────────────
  getUsers: async (page = 1, limit = 20) => {
    const skip = (page - 1) * limit;
    const users = await userRepository.findAll(skip, limit);
    const total = await userRepository.countAll();
    return { users, total };
  },

  getUserById: async (id) => {
    return userRepository.findByIdWithOrders(id);
  },

  // ─── Orders ──────────────────────────────────────────────────────────────────
  getOrders: async (status, page = 1, limit = 20) => {
    const filter = {};
    if (status) filter.status = status;
    const skip = (page - 1) * limit;
    
    const orders = await orderRepository.findAll(filter, skip, limit);
    const total = await orderRepository.countAll(filter);
    return { orders, total };
  },

  // ─── Dashboard Stats ─────────────────────────────────────────────────────────
  getDashboardStats: async () => {
    const [totalOrders, totalProducts, totalBlueprints, totalUsers, revenueAgg] = await Promise.all([
      orderRepository.countAll(),
      productRepository.countAll({ isActive: true }),
      blueprintRepository.countAll({ isActive: true }),
      userRepository.countAll(),
      orderRepository.aggregateRevenue(),
    ]);

    const totalRevenue = revenueAgg[0]?.total || 0;

    return { totalOrders, totalProducts, totalBlueprints, totalUsers, totalRevenue };
  },
};

export default adminService;
