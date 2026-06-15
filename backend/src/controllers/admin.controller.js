import adminService from '../services/admin.service.js';

class AdminController {
  // ─── Zap Weight Config ───────────────────────────────────────────────────────
  async getGlobalWeights(req, res, next) {
    try {
      const config = await adminService.getGlobalWeights();
      res.json({ success: true, weights: config });
    } catch (err) { next(err); }
  }

  async updateGlobalWeights(req, res, next) {
    try {
      const { availWeight, ratingWeight, priceWeight } = req.body;
      const config = await adminService.updateGlobalWeights(availWeight, ratingWeight, priceWeight);
      res.json({ success: true, weights: config });
    } catch (err) { next(err); }
  }

  async updateUserWeights(req, res, next) {
    try {
      const { availWeight, ratingWeight, priceWeight } = req.body;
      const user = await adminService.updateUserWeights(req.params.userId, availWeight, ratingWeight, priceWeight);
      res.json({ success: true, user });
    } catch (err) { next(err); }
  }

  // ─── Users ───────────────────────────────────────────────────────────────────
  async getUsers(req, res, next) {
    try {
      const { page = 1, limit = 20 } = req.query;
      const { users, total } = await adminService.getUsers(Number(page), Number(limit));
      res.json({ success: true, users, total });
    } catch (err) { next(err); }
  }

  async getUserById(req, res, next) {
    try {
      const user = await adminService.getUserById(req.params.id);
      if (!user) return res.status(404).json({ success: false, message: 'User not found' });
      res.json({ success: true, user });
    } catch (err) { next(err); }
  }

  // ─── Orders ──────────────────────────────────────────────────────────────────
  async getOrders(req, res, next) {
    try {
      const { status, page = 1, limit = 20 } = req.query;
      const { orders, total } = await adminService.getOrders(status, Number(page), Number(limit));
      res.json({ success: true, orders, total });
    } catch (err) { next(err); }
  }

  // ─── Dashboard Stats ─────────────────────────────────────────────────────────
  async getDashboardStats(req, res, next) {
    try {
      const stats = await adminService.getDashboardStats();
      res.json({ success: true, stats });
    } catch (err) { next(err); }
  }
}

export default new AdminController();
