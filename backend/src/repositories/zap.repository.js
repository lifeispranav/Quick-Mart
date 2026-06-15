import ZapWeightConfig from '../models/ZapWeightConfig.js';

class ZapRepository {
  async getGlobalConfig() {
    return ZapWeightConfig.findOne({ scope: 'global' });
  }

  async updateGlobalConfig(availWeight, ratingWeight, priceWeight) {
    return ZapWeightConfig.findOneAndUpdate(
      { scope: 'global' },
      { availWeight, ratingWeight, priceWeight },
      { upsert: true, returnDocument: 'after' }
    );
  }
}

export default new ZapRepository();
