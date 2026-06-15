/**
 * OpenAI AI Provider (Stub)
 * Implements the same AIProvider interface as gemini.provider.js
 * To activate: set AI_PROVIDER=openai in .env and install the 'openai' package:
 *   pnpm add openai
 *
 * Then replace the stub below with the real implementation.
 */

const openaiProvider = {
  name: 'openai',

  parseCategories: async (naturalText) => {
    throw new Error(
      'OpenAI provider is not yet implemented. Set AI_PROVIDER=gemini or implement this stub.'
    );
  },
};

export default openaiProvider;
