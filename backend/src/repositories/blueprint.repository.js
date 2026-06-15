import Blueprint from '../models/Blueprint.js';

const blueprintRepository = {
  findAll: async ({ tag, isActive = true } = {}) => {
    const filter = { isActive };
    if (tag) filter.tags = tag;
    return Blueprint.find(filter).lean();
  },

  findById: async (id) => {
    return Blueprint.findById(id).lean();
  },

  create: async (data) => {
    return Blueprint.create(data);
  },

  update: async (id, data) => {
    return Blueprint.findByIdAndUpdate(id, data, { returnDocument: 'after', runValidators: true }).lean();
  },

  delete: async (id) => {
    return Blueprint.findByIdAndUpdate(id, { isActive: false }, { returnDocument: 'after' }).lean();
  },

  countAll: async (query = {}) => {
    return Blueprint.countDocuments(query);
  },
};

export default blueprintRepository;
