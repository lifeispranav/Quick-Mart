import productRepository from '../repositories/product.repository.js';

const productService = {
  getAll: async ({ category, search, page, limit }) => {
    let filter = { isActive: true };
    if (category) filter.category = new RegExp(category, 'i');
    if (search) {
      const words = search.split(/\s+/).filter(w => w.length > 3);
      const regexPattern = words.length > 0 ? words.join('|') : search;
      filter.$or = [
        { name: new RegExp(regexPattern, 'i') },
        { category: new RegExp(regexPattern, 'i') },
        { tags: new RegExp(regexPattern, 'i') }
      ];
    }
    const [products, total] = await Promise.all([
      productRepository.findAll({ category, search, page, limit }),
      productRepository.countAll(filter),
    ]);
    return { products, total, page: Number(page), limit: Number(limit) };
  },

  getById: async (id) => {
    const product = await productRepository.findById(id);
    if (!product) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return product;
  },

  create: async (data) => {
    return productRepository.create(data);
  },

  update: async (id, data) => {
    const product = await productRepository.update(id, data);
    if (!product) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return product;
  },

  delete: async (id) => {
    const product = await productRepository.softDelete(id);
    if (!product) {
      const err = new Error('Product not found');
      err.statusCode = 404;
      throw err;
    }
    return product;
  },
};

export default productService;
