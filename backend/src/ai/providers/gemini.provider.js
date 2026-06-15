import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Gemini AI Provider
 * Implements the AIProvider interface:
 *   parseCategories(naturalText: string): Promise<string[]>
 */

let genAI = null;

const getClient = () => {
  if (!genAI) {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      throw new Error('GEMINI_API_KEY is not configured');
    }
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  }
  return genAI;
};

const SYSTEM_PROMPT = `You are a product category extraction assistant for a quick-commerce app.
Given a natural language phrase describing a need or situation, extract a JSON array of specific product categories needed.
Rules:
- Return ONLY a JSON array of strings, nothing else
- If the user explicitly lists items (e.g., "balloons, cakes, chips"), you MUST include ALL of those explicitly mentioned items.
- If it's a situational phrase (e.g., "movie night"), infer the necessary items.
- Be specific but generic (e.g., "Bandages" not "Johnson & Johnson bandages")
- Categories must match real purchasable products
- Examples:
  "I cut my finger" → ["Bandages", "Antiseptic", "Cotton"]
  "Movie night" → ["Popcorn", "Soft Drink", "Chips", "Candles"]
  "Products for Party: like balloon, chips, candles, cakes" → ["Balloons", "Chips", "Candles", "Cakes"]`;

const geminiProvider = {
  name: 'gemini',

  parseCategories: async (naturalText, validCategories = []) => {
    const client = getClient();
    const model = client.getGenerativeModel({ model: 'gemini-2.5-flash' });

    let prompt = `${SYSTEM_PROMPT}\n\nUser input: "${naturalText}"\n\nRespond with ONLY the JSON array:`;
    if (validCategories.length > 0) {
      prompt = `${SYSTEM_PROMPT}\n\nIMPORTANT: You MUST ONLY select categories from this exact list: ${JSON.stringify(validCategories)}\nDo NOT invent new categories.\n\nUser input: "${naturalText}"\n\nRespond with ONLY the JSON array:`;
    }

    const result = await model.generateContent(prompt);
    const responseText = result.response.text().trim();

    // Extract JSON array from response (handle markdown code blocks)
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('AI did not return a valid JSON array');
    }

    const categories = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(categories)) {
      throw new Error('AI response is not an array');
    }

    return categories.filter((c) => typeof c === 'string' && c.trim().length > 0);
  },
};

export default geminiProvider;
