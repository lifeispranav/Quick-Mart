import blueprintRepository from '../repositories/blueprint.repository.js';

const blueprintService = {
  getAll: async ({ tag } = {}) => {
    const blueprints = await blueprintRepository.findAll({ tag });
    return blueprints.map((b) => ({
      ...b,
      categoryCount: b.categories.length,
    }));
  },

  getById: async (id) => {
    const blueprint = await blueprintRepository.findById(id);
    if (!blueprint) {
      const err = new Error('Blueprint not found');
      err.statusCode = 404;
      throw err;
    }
    return { ...blueprint, categoryCount: blueprint.categories.length };
  },

  create: async (data) => {
    return blueprintRepository.create(data);
  },

  update: async (id, data) => {
    const blueprint = await blueprintRepository.update(id, data);
    if (!blueprint) {
      const err = new Error('Blueprint not found');
      err.statusCode = 404;
      throw err;
    }
    return blueprint;
  },

  delete: async (id) => {
    const blueprint = await blueprintRepository.delete(id);
    if (!blueprint) {
      const err = new Error('Blueprint not found');
      err.statusCode = 404;
      throw err;
    }
    return blueprint;
  },
};

export default blueprintService;
