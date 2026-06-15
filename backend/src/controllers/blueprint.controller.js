import blueprintService from '../services/blueprint.service.js';

const blueprintController = {
  getAll: async (req, res, next) => {
    try {
      const { tag } = req.query;
      const blueprints = await blueprintService.getAll({ tag });
      res.status(200).json({ success: true, blueprints });
    } catch (err) {
      next(err);
    }
  },

  getById: async (req, res, next) => {
    try {
      const blueprint = await blueprintService.getById(req.params.id);
      res.status(200).json({ success: true, blueprint });
    } catch (err) {
      next(err);
    }
  },

  create: async (req, res, next) => {
    try {
      const blueprint = await blueprintService.create(req.body);
      res.status(201).json({ success: true, blueprint });
    } catch (err) {
      next(err);
    }
  },

  update: async (req, res, next) => {
    try {
      const blueprint = await blueprintService.update(req.params.id, req.body);
      res.status(200).json({ success: true, blueprint });
    } catch (err) {
      next(err);
    }
  },

  delete: async (req, res, next) => {
    try {
      await blueprintService.delete(req.params.id);
      res.status(200).json({ success: true, message: 'Blueprint deactivated' });
    } catch (err) {
      next(err);
    }
  },
};

export default blueprintController;
