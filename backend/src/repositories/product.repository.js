import Product from '../models/Product.js';

const productRepository = {
  findAll: async ({ category, search, page = 1, limit = 20, isActive = true } = {}) => {
    const filter = { isActive };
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
    return Product.find(filter)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean();
  },

  findByCategory: async (category) => {
    return Product.find({
      category: new RegExp(`^${category}$`, 'i'),
      isActive: true,
    }).lean();
  },

  findById: async (id) => {
    return Product.findById(id).lean();
  },

  create: async (data) => {
    return Product.create(data);
  },

  update: async (id, data) => {
    return Product.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true }).lean();
  },

  softDelete: async (id) => {
    return Product.findByIdAndUpdate(id, { isActive: false }, { returnDocument: 'after' }).lean();
  },

  countAll: async (query = {}) => {
    return Product.countDocuments(query);
  },
};

export default productRepository;
