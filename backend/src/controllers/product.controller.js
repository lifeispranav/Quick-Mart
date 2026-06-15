import productService from '../services/product.service.js';

const productController = {
  getAll: async (req, res, next) => {
    try {
      const { category, search, page = 1, limit = 20 } = req.query;
      const result = await productService.getAll({ category, search, page: Number(page), limit: Number(limit) });
      res.status(200).json({ success: true, ...result });
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const product = await productService.getById(req.params.id);
      res.status(200).json({ success: true, product });
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const product = await productService.create(req.body);
      res.status(201).json({ success: true, product });
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const product = await productService.update(req.params.id, req.body);
      res.status(200).json({ success: true, product });
    } catch (err) {
      next(err);
    }
  },

  delete: async (req, res, next) => {
    try {
      await productService.delete(req.params.id);
      res.status(200).json({ success: true, message: 'Product deactivated' });
    } catch (err) {
      next(err);
    }
  },
};

export default productController;
