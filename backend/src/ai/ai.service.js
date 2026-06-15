import geminiProvider from './providers/gemini.provider.js';
import openaiProvider from './providers/openai.provider.js';

/**
 * AI Service — Provider Factory
 * Reads AI_PROVIDER env variable to select the correct provider.
 * Supported: 'gemini' (default), 'openai'
 *
 * To switch providers: change AI_PROVIDER in .env — no code changes needed.
 */

const providers = {
  gemini: geminiProvider,
  openai: openaiProvider,
};

const getProvider = () => {
  const providerName = (process.env.AI_PROVIDER || 'gemini').toLowerCase();
  const provider = providers[providerName];

  if (!provider) {
    throw new Error(
      `Unknown AI_PROVIDER: "${providerName}". Supported: ${Object.keys(providers).join(', ')}`
    );
  }

  return provider;
};

import Product from '../models/Product.js';

const aiService = {
  parseCategories: async (naturalText) => {
    try {
      const provider = getProvider();
      const categories = await provider.parseCategories(naturalText);
      console.log(`✅ AI [${provider.name}] parsed "${naturalText}" → [${categories.join(', ')}]`);

      // Filter out pseudo-categories that have no matching products in the DB
      const validatedCategories = [];
      for (const cat of categories) {
        // Split category into words and create a regex that matches ANY of the words (ignoring short words)
        const words = cat.split(/\s+/).filter(w => w.length > 3);
        const regexPattern = words.length > 0 ? words.join('|') : cat;
        
        const count = await Product.countDocuments({
          isActive: true,
          $or: [
            { name: new RegExp(regexPattern, 'i') },
            { category: new RegExp(regexPattern, 'i') },
            { tags: new RegExp(regexPattern, 'i') }
          ]
        });
        if (count > 0) validatedCategories.push(cat);
      }

      if (validatedCategories.length === 0 && categories.length > 0) {
        console.warn(`⚠️  All AI categories had 0 products. Returning original to let UI handle it.`);
        return categories; 
      }
      return validatedCategories;
    } catch (err) {
      console.warn(`⚠️  AI parsing failed (${err.message}), using fallback splitter`);
      // Fallback: split by commas or "and", capitalize each word
      return naturalText
        .split(/,|\band\b/i)
        .map((s) => s.trim())
        .filter((s) => s.length > 0)
        .map((s) => s.charAt(0).toUpperCase() + s.slice(1));
    }
  },
};

export default aiService;
