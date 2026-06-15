import zapService from '../services/zap.service.js';
import aiService from '../ai/ai.service.js';
import blueprintService from '../services/blueprint.service.js';

const cartController = {
  /**
   * POST /api/v1/cart/zap
   * Accepts blueprintId OR naturalText to resolve cart items.
   */
  zap: async (req, res, next) => {
    try {
      const { blueprintId, naturalText } = req.body;
      const userId = req.user?._id || null;

      let categories = [];

      if (blueprintId) {
        const blueprint = await blueprintService.getById(blueprintId);
        categories = blueprint.categories;
      } else if (naturalText) {
        categories = await aiService.parseCategories(naturalText);
      } else {
        return res.status(400).json({
          success: false,
          message: 'Provide either blueprintId or naturalText',
        });
      }

      const resolved = await zapService.zapResolve(categories, userId);

      // Filter out unresolved categories
      const cart = resolved.filter((r) => r.product !== null);
      const unresolved = resolved.filter((r) => r.product === null).map((r) => r.category);

      res.status(200).json({
        success: true,
        cart,
        unresolved,
        weightsSource: resolved[0]?.weightsUsed?.source || 'defaults',
        totalItems: cart.length,
        totalAmount: cart.reduce((sum, r) => sum + r.product.price, 0),
      });
    } catch (err) {
      next(err);
    }
  },

  /**
   * POST /api/v1/cart/ai-parse
   * Parses natural text into category array (for FAB on home screen).
   */
  aiParse: async (req, res, next) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ success: false, message: 'text is required' });
      }
      const categories = await aiService.parseCategories(text);
      res.status(200).json({ success: true, categories });
    } catch (err) {
      next(err);
    }
  },
};

export default cartController;
