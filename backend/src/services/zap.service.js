import productRepository from '../repositories/product.repository.js';
import zapRepository from '../repositories/zap.repository.js';
import userRepository from '../repositories/user.repository.js';

/**
 * Zap Service — The Algorithmic Curation Engine
 *
 * Scoring Formula:
 *   Score = (W_avail × availability) + (W_rating × normalizedRating) − (W_price × normalizedPrice)
 *
 * Weight Selection Priority:
 *   1. User has ≥5 orders → use learnt purchasePattern weights
 *   2. Admin-set global ZapWeightConfig
 *   3. Hardcoded defaults (avail: 0.5, rating: 0.3, price: 0.2)
 */

const DEFAULT_WEIGHTS = {
  availWeight: 0.5,
  ratingWeight: 0.3,
  priceWeight: 0.2,
};

const MIN_ORDERS_FOR_PERSONALIZATION = 5;

/**
 * Load weights for a given user.
 * Returns weights + a flag indicating if personalization was used.
 */
const loadWeights = async (userId) => {
  // 1. Try user personalization
  if (userId) {
    const user = await userRepository.findByIdWithOrders(userId);
    if (user && user.orderHistory.length >= MIN_ORDERS_FOR_PERSONALIZATION) {
      const p = user.purchasePattern;
      return {
        availWeight: p.availWeight,
        ratingWeight: p.ratingWeight,
        priceWeight: p.priceWeight,
        source: 'personalized',
      };
    }
  }

  // 2. Try admin global config
  const globalConfig = await zapRepository.getGlobalConfig();
  if (globalConfig) {
    return {
      availWeight: globalConfig.availWeight,
      ratingWeight: globalConfig.ratingWeight,
      priceWeight: globalConfig.priceWeight,
      source: 'admin_global',
    };
  }

  // 3. Hardcoded defaults
  return { ...DEFAULT_WEIGHTS, source: 'defaults' };
};

/**
 * Normalize a value within a min-max range to [0, 1].
 */
const normalize = (value, min, max) => {
  if (max === min) return 0.5;
  return (value - min) / (max - min);
};

/**
 * Score a single product given a set of products in the same category.
 * Prices are normalized relative to the category's min/max price.
 */
const scoreProduct = (product, minPrice, maxPrice, weights) => {
  const normalizedRating = product.rating / 5; // 0–5 → 0–1
  const normalizedPrice = normalize(product.price, minPrice, maxPrice); // lower price = higher score after inversion

  return (
    weights.availWeight * product.availabilityScore +
    weights.ratingWeight * normalizedRating -
    weights.priceWeight * normalizedPrice
  );
};

/**
 * Main Zap function: resolves a category array to best-matched products.
 * @param {string[]} categories - Array of category strings
 * @param {string|null} userId - Optional user ID for personalized weights
 * @returns {Promise<Array<{ category, product, score, weightsUsed }>>}
 */
const zapResolve = async (categories, userId = null) => {
  const weights = await loadWeights(userId);
  console.log(`⚡ Zap using weights [${weights.source}]:`, weights);

  const results = await Promise.all(
    categories.map(async (category) => {
      const products = await productRepository.findAll({ search: category, limit: 100 });

      if (!products || products.length === 0) {
        return { category, product: null, score: null, weightsUsed: weights };
      }

      if (products.length === 1) {
        return { category, product: products[0], score: 1, weightsUsed: weights };
      }

      // Get price bounds for normalization within this category
      const prices = products.map((p) => p.price);
      const minPrice = Math.min(...prices);
      const maxPrice = Math.max(...prices);

      // Score all products and pick the best
      const scored = products.map((p) => ({
        product: p,
        score: scoreProduct(p, minPrice, maxPrice, weights),
      }));

      scored.sort((a, b) => b.score - a.score);
      const best = scored[0];

      return {
        category,
        product: best.product,
        score: parseFloat(best.score.toFixed(4)),
        weightsUsed: weights,
      };
    })
  );

  return results;
};

/**
 * Update user's purchase pattern weights after a completed order.
 * Uses a rolling average approach.
 * Call this AFTER a successful order payment.
 * @param {string} userId
 * @param {{ avgItemPrice, avgRating, avgAvailability }} orderStats
 */
const updateUserPurchasePattern = async (userId, orderStats) => {
  try {
    const user = await userRepository.findByIdWithOrders(userId);
    if (!user) return;

    const orderCount = user.orderHistory.length;
    if (orderCount < 2) return; // Need at least 2 orders to start learning

    // Simple heuristic: if user tends to buy cheap items, increase price weight
    // This simulates learning from history
    const currentPattern = user.purchasePattern;
    const priceInfluence = orderStats.avgItemPrice < 100 ? 0.05 : -0.02;
    const ratingInfluence = orderStats.avgRating > 4.2 ? 0.03 : -0.01;

    let newPriceWeight = Math.min(0.6, Math.max(0.1, currentPattern.priceWeight + priceInfluence));
    let newRatingWeight = Math.min(0.5, Math.max(0.1, currentPattern.ratingWeight + ratingInfluence));
    let newAvailWeight = Math.max(0.2, 1 - newPriceWeight - newRatingWeight);

    // Re-normalize to ensure sum = 1
    const total = newPriceWeight + newRatingWeight + newAvailWeight;
    newPriceWeight = parseFloat((newPriceWeight / total).toFixed(3));
    newRatingWeight = parseFloat((newRatingWeight / total).toFixed(3));
    newAvailWeight = parseFloat((1 - newPriceWeight - newRatingWeight).toFixed(3));

    await userRepository.updateById(userId, {
      'purchasePattern.priceWeight': newPriceWeight,
      'purchasePattern.ratingWeight': newRatingWeight,
      'purchasePattern.availWeight': newAvailWeight,
      'purchasePattern.totalOrdersUsedForCalc': orderCount,
    });

    console.log(`📈 Updated purchase pattern for user ${userId}:`, {
      priceWeight: newPriceWeight,
      ratingWeight: newRatingWeight,
      availWeight: newAvailWeight,
    });
  } catch (err) {
    console.error('⚠️  Failed to update purchase pattern:', err.message);
    // Non-critical — don't throw
  }
};

const zapService = {
  zapResolve,
  updateUserPurchasePattern,
  loadWeights,
};

export default zapService;
