import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
import Blueprint from '../models/Blueprint.js';
import User from '../models/User.js';
import ZapWeightConfig from '../models/ZapWeightConfig.js';

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/amazonnow';

const blueprints = [
  {
    title: 'Movie Night',
    description: 'Everything you need for the perfect movie night at home',
    emoji: '🎬',
    categories: ['Popcorn', 'Soft Drink', 'Chips', 'Chocolate', 'Candles'],
    tags: ['fun', 'home', 'night'],
  },
  {
    title: 'Power Outage',
    description: 'Stay prepared when the lights go out',
    emoji: '⚡',
    categories: ['Flashlight', 'Batteries', 'Candles', 'Bottled Water', 'Matches'],
    tags: ['emergency', 'home', 'safety'],
  },
  {
    title: 'First Aid Emergency',
    description: 'Quick access to essential medical supplies',
    emoji: '🩹',
    categories: ['Bandages', 'Antiseptic', 'Painkiller', 'Cotton', 'Burn Cream'],
    tags: ['emergency', 'medical', 'safety'],
  },
  {
    title: 'Work From Home',
    description: 'Fuel your productivity all day long',
    emoji: '💻',
    categories: ['Coffee', 'Energy Drink', 'Snack Bar', 'Bottled Water', 'Notebook'],
    tags: ['work', 'productivity', 'home'],
  },
  {
    title: 'Birthday Party',
    description: 'Make someone\'s day extra special',
    emoji: '🎂',
    categories: ['Balloons', 'Candles', 'Chips', 'Soft Drink', 'Chocolate', 'Paper Plates'],
    tags: ['fun', 'party', 'celebration'],
  },
  {
    title: 'Rainy Day',
    description: 'Cozy up indoors with everything you need',
    emoji: '🌧️',
    categories: ['Tea', 'Biscuits', 'Chocolate', 'Candles', 'Instant Noodles'],
    tags: ['home', 'comfort', 'cozy'],
  },
  {
    title: 'Gym Day',
    description: 'Fuel your workout and recovery',
    emoji: '💪',
    categories: ['Energy Drink', 'Protein Bar', 'Bottled Water', 'Electrolyte Drink'],
    tags: ['fitness', 'health', 'workout'],
  },
  {
    title: 'House Party',
    description: 'Stock up for a night to remember',
    emoji: '🎉',
    categories: ['Chips', 'Soft Drink', 'Popcorn', 'Paper Plates', 'Balloons', 'Napkins'],
    tags: ['fun', 'party', 'social'],
  },
];

const products = [
  // Popcorn
  { name: 'Act II Butter Popcorn', category: 'Popcorn', price: 50, rating: 4.5, availabilityScore: 0.95, deliverySpeedMinutes: 20, brand: 'Act II', imageUrl: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=300' },
  { name: 'Bingo Mad Angles Popcorn', category: 'Popcorn', price: 40, rating: 4.2, availabilityScore: 0.9, deliverySpeedMinutes: 25, brand: 'Bingo', imageUrl: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?w=300' },
  { name: 'Yellow Mellow Caramel Popcorn', category: 'Popcorn', price: 120, rating: 4.7, availabilityScore: 0.7, deliverySpeedMinutes: 30, brand: 'Yellow Mellow', imageUrl: 'https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=300' },

  // Soft Drink
  { name: 'Coca-Cola 750ml', category: 'Soft Drink', price: 45, rating: 4.8, availabilityScore: 0.99, deliverySpeedMinutes: 15, brand: 'Coca-Cola', imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=300' },
  { name: 'Sprite 600ml', category: 'Soft Drink', price: 40, rating: 4.6, availabilityScore: 0.97, deliverySpeedMinutes: 15, brand: 'Sprite', imageUrl: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=300' },
  { name: 'Mountain Dew 500ml', category: 'Soft Drink', price: 38, rating: 4.3, availabilityScore: 0.88, deliverySpeedMinutes: 20, brand: 'PepsiCo', imageUrl: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=300' },

  // Chips
  { name: "Lay's Classic Salted 90g", category: 'Chips', price: 30, rating: 4.7, availabilityScore: 0.98, deliverySpeedMinutes: 15, brand: "Lay's", imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300' },
  { name: 'Pringles Original 110g', category: 'Chips', price: 120, rating: 4.6, availabilityScore: 0.85, deliverySpeedMinutes: 25, brand: 'Pringles', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300' },
  { name: 'Doritos Nacho Cheese 100g', category: 'Chips', price: 80, rating: 4.5, availabilityScore: 0.9, deliverySpeedMinutes: 20, brand: 'Doritos', imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=300' },

  // Chocolate
  { name: 'Dairy Milk Silk 150g', category: 'Chocolate', price: 180, rating: 4.9, availabilityScore: 0.92, deliverySpeedMinutes: 20, brand: 'Cadbury', imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300' },
  { name: 'KitKat 4-Finger 45g', category: 'Chocolate', price: 50, rating: 4.6, availabilityScore: 0.95, deliverySpeedMinutes: 15, brand: 'Nestle', imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300' },
  { name: 'Snickers Bar 50g', category: 'Chocolate', price: 45, rating: 4.4, availabilityScore: 0.9, deliverySpeedMinutes: 18, brand: 'Mars', imageUrl: 'https://images.unsplash.com/photo-1606312619070-d48b4c652a52?w=300' },

  // Candles
  { name: 'Yankee Candle Vanilla (Medium)', category: 'Candles', price: 350, rating: 4.8, availabilityScore: 0.7, deliverySpeedMinutes: 35, brand: 'Yankee', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300' },
  { name: 'Ikea Tea Light Candles 10-pack', category: 'Candles', price: 99, rating: 4.3, availabilityScore: 0.85, deliverySpeedMinutes: 25, brand: 'Ikea', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300' },
  { name: 'Emergency White Candle 4-pack', category: 'Candles', price: 40, rating: 4.0, availabilityScore: 0.95, deliverySpeedMinutes: 18, brand: 'Generic', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300' },

  // Flashlight
  { name: 'Eveready Rechargeable Torch', category: 'Flashlight', price: 299, rating: 4.4, availabilityScore: 0.82, deliverySpeedMinutes: 30, brand: 'Eveready', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
  { name: 'Mini LED Pocket Flashlight', category: 'Flashlight', price: 149, rating: 4.1, availabilityScore: 0.88, deliverySpeedMinutes: 25, brand: 'Generic', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },

  // Batteries
  { name: 'Duracell AA 8-pack', category: 'Batteries', price: 199, rating: 4.7, availabilityScore: 0.93, deliverySpeedMinutes: 20, brand: 'Duracell', imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300' },
  { name: 'Eveready AA 6-pack', category: 'Batteries', price: 120, rating: 4.3, availabilityScore: 0.9, deliverySpeedMinutes: 18, brand: 'Eveready', imageUrl: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300' },

  // Bottled Water
  { name: 'Bisleri 1L x 6-pack', category: 'Bottled Water', price: 90, rating: 4.5, availabilityScore: 0.99, deliverySpeedMinutes: 12, brand: 'Bisleri', imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300' },
  { name: 'Kinley 500ml x 12-pack', category: 'Bottled Water', price: 120, rating: 4.4, availabilityScore: 0.97, deliverySpeedMinutes: 15, brand: 'Kinley', imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=300' },

  // Matches
  { name: 'Wimco Safety Matches 10-box', category: 'Matches', price: 25, rating: 4.2, availabilityScore: 0.94, deliverySpeedMinutes: 15, brand: 'Wimco', imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300' },

  // Bandages
  { name: 'Band-Aid Flexible Fabric 20-count', category: 'Bandages', price: 85, rating: 4.6, availabilityScore: 0.92, deliverySpeedMinutes: 18, brand: 'Band-Aid', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },
  { name: 'Dettol Wound Plasters 20-pack', category: 'Bandages', price: 70, rating: 4.4, availabilityScore: 0.88, deliverySpeedMinutes: 20, brand: 'Dettol', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },

  // Antiseptic
  { name: 'Dettol Antiseptic Liquid 100ml', category: 'Antiseptic', price: 95, rating: 4.7, availabilityScore: 0.9, deliverySpeedMinutes: 20, brand: 'Dettol', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },
  { name: 'Savlon Antiseptic Cream 60g', category: 'Antiseptic', price: 75, rating: 4.5, availabilityScore: 0.85, deliverySpeedMinutes: 22, brand: 'Savlon', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },

  // Painkiller
  { name: 'Dolo 650 Strip (15 tabs)', category: 'Painkiller', price: 30, rating: 4.8, availabilityScore: 0.96, deliverySpeedMinutes: 20, brand: 'Micro Labs', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },
  { name: 'Crocin Advance 500mg (20 tabs)', category: 'Painkiller', price: 45, rating: 4.6, availabilityScore: 0.93, deliverySpeedMinutes: 18, brand: 'GSK', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },

  // Burn Cream
  { name: 'Burnol Antiseptic Cream 20g', category: 'Burn Cream', price: 65, rating: 4.5, availabilityScore: 0.8, deliverySpeedMinutes: 22, brand: 'Dr. Morpen', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },

  // Cotton
  { name: 'Johnson Cotton Balls 100-pack', category: 'Cotton', price: 50, rating: 4.3, availabilityScore: 0.88, deliverySpeedMinutes: 20, brand: 'Johnson', imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300' },

  // Coffee
  { name: 'Nescafe Classic 50g', category: 'Coffee', price: 120, rating: 4.6, availabilityScore: 0.95, deliverySpeedMinutes: 18, brand: 'Nescafe', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300' },
  { name: 'Bru Gold Instant Coffee 50g', category: 'Coffee', price: 95, rating: 4.4, availabilityScore: 0.92, deliverySpeedMinutes: 18, brand: 'Bru', imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300' },

  // Energy Drink
  { name: 'Red Bull 250ml', category: 'Energy Drink', price: 125, rating: 4.7, availabilityScore: 0.9, deliverySpeedMinutes: 20, brand: 'Red Bull', imageUrl: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=300' },
  { name: 'Monster Energy 500ml', category: 'Energy Drink', price: 110, rating: 4.5, availabilityScore: 0.85, deliverySpeedMinutes: 22, brand: 'Monster', imageUrl: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=300' },

  // Snack Bar
  { name: 'RiteBite Max Protein Bar 75g', category: 'Snack Bar', price: 80, rating: 4.3, availabilityScore: 0.82, deliverySpeedMinutes: 25, brand: 'RiteBite', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
  { name: 'Kind Dark Chocolate Bar 40g', category: 'Snack Bar', price: 120, rating: 4.6, availabilityScore: 0.75, deliverySpeedMinutes: 30, brand: 'Kind', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },

  // Balloons
  { name: 'Party Balloons 50-pack (Multicolor)', category: 'Balloons', price: 99, rating: 4.4, availabilityScore: 0.88, deliverySpeedMinutes: 25, brand: 'Generic', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300' },
  { name: 'Metallic Latex Balloons 20-pack', category: 'Balloons', price: 149, rating: 4.6, availabilityScore: 0.82, deliverySpeedMinutes: 28, brand: 'Sempertex', imageUrl: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=300' },

  // Paper Plates
  { name: 'Chuk! Biodegradable Plates 8"x25', category: 'Paper Plates', price: 75, rating: 4.2, availabilityScore: 0.9, deliverySpeedMinutes: 20, brand: 'Chuk', imageUrl: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=300' },

  // Napkins
  { name: 'Scotties Facial Tissue 200-sheets', category: 'Napkins', price: 60, rating: 4.3, availabilityScore: 0.92, deliverySpeedMinutes: 18, brand: 'Scotties', imageUrl: 'https://images.unsplash.com/photo-1536304929831-ee1ca9d44906?w=300' },

  // Tea
  { name: 'Tata Tea Gold 100g', category: 'Tea', price: 85, rating: 4.6, availabilityScore: 0.97, deliverySpeedMinutes: 15, brand: 'Tata', imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300' },
  { name: 'Darjeeling Green Tea 25 bags', category: 'Tea', price: 120, rating: 4.4, availabilityScore: 0.85, deliverySpeedMinutes: 22, brand: 'Organic India', imageUrl: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300' },

  // Biscuits
  { name: 'Parle-G 800g', category: 'Biscuits', price: 70, rating: 4.8, availabilityScore: 0.99, deliverySpeedMinutes: 12, brand: 'Parle', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },
  { name: 'Britannia Good Day Cashew 200g', category: 'Biscuits', price: 40, rating: 4.5, availabilityScore: 0.95, deliverySpeedMinutes: 15, brand: 'Britannia', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },

  // Instant Noodles
  { name: 'Maggi 2-Minute Noodles 12-pack', category: 'Instant Noodles', price: 180, rating: 4.7, availabilityScore: 0.96, deliverySpeedMinutes: 18, brand: 'Maggi', imageUrl: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300' },
  { name: 'Knorr Cup-a-Soup 4-pack', category: 'Instant Noodles', price: 120, rating: 4.3, availabilityScore: 0.88, deliverySpeedMinutes: 20, brand: 'Knorr', imageUrl: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=300' },

  // Protein Bar
  { name: 'MuscleBlaze Protein Bar 75g', category: 'Protein Bar', price: 90, rating: 4.4, availabilityScore: 0.8, deliverySpeedMinutes: 25, brand: 'MuscleBlaze', imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300' },

  // Electrolyte Drink
  { name: 'Gatorade Blue Bolt 500ml', category: 'Electrolyte Drink', price: 90, rating: 4.5, availabilityScore: 0.85, deliverySpeedMinutes: 22, brand: 'Gatorade', imageUrl: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=300' },

  // Notebook
  { name: 'Classmate Spiral Notebook A5', category: 'Notebook', price: 65, rating: 4.2, availabilityScore: 0.88, deliverySpeedMinutes: 25, brand: 'Classmate', imageUrl: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300' },
];

const seed = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Product.deleteMany({}),
      Blueprint.deleteMany({}),
      User.deleteMany({ role: 'user' }),
      ZapWeightConfig.deleteMany({}),
    ]);
    console.log('🗑️  Cleared existing data');

    // Normalize prices per category for _normalizedPrice field
    const categoryMap = {};
    products.forEach((p) => {
      if (!categoryMap[p.category]) categoryMap[p.category] = [];
      categoryMap[p.category].push(p.price);
    });

    const normalizedProducts = products.map((p) => {
      const prices = categoryMap[p.category];
      const min = Math.min(...prices);
      const max = Math.max(...prices);
      const _normalizedPrice = max === min ? 0.5 : (p.price - min) / (max - min);
      return { ...p, _normalizedPrice };
    });

    // Seed
    const [insertedProducts, insertedBlueprints] = await Promise.all([
      Product.insertMany(normalizedProducts),
      Blueprint.insertMany(blueprints),
    ]);

    // Create admin user
    await User.findOneAndUpdate(
      { phone: '+919999999999' },
      { phone: '+919999999999', name: 'Admin', role: 'admin' },
      { upsert: true, new: true }
    );

    // Create global Zap weight config
    await ZapWeightConfig.findOneAndUpdate(
      { scope: 'global' },
      { scope: 'global', availWeight: 0.5, ratingWeight: 0.3, priceWeight: 0.2 },
      { upsert: true, new: true }
    );

    console.log(`✅ Seeded ${insertedProducts.length} products`);
    console.log(`✅ Seeded ${insertedBlueprints.length} blueprints`);
    console.log(`✅ Admin user: phone=+919999999999, OTP=123456`);
    console.log(`✅ Global Zap weights: avail=0.5, rating=0.3, price=0.2`);
    console.log('🎉 Seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed failed:', err);
    process.exit(1);
  }
};

seed();
