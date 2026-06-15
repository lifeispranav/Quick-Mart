import mongoose from 'mongoose';
import 'dotenv/config';
import Product from '../src/models/Product.js';

const RICH_PRODUCTS = [
  // ─── DRINKS ──────────────────────────────────────────────────────────────
  {
    name: "Coca-Cola 750ml",
    category: "Drinks",
    price: 45,
    rating: 4.8,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 10,
    imageUrl: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=500&q=80",
    brand: "Coca-Cola"
  },
  {
    name: "Sprite 600ml",
    category: "Drinks",
    price: 40,
    rating: 4.6,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 10,
    imageUrl: "https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?w=500&q=80",
    brand: "Sprite"
  },
  {
    name: "Red Bull Energy Drink 250ml",
    category: "Drinks",
    price: 125,
    rating: 4.9,
    availabilityScore: 0.85,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=500&q=80",
    brand: "Red Bull"
  },
  {
    name: "Tropicana Orange Juice 1L",
    category: "Drinks",
    price: 120,
    rating: 4.5,
    availabilityScore: 0.8,
    deliverySpeedMinutes: 20,
    imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500&q=80",
    brand: "Tropicana"
  },

  // ─── SNACKS ──────────────────────────────────────────────────────────────
  {
    name: "Lay's Classic Salted 90g",
    category: "Snacks",
    price: 30,
    rating: 4.7,
    availabilityScore: 1.0,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&q=80",
    brand: "Lay's"
  },
  {
    name: "Doritos Nacho Cheese 100g",
    category: "Snacks",
    price: 80,
    rating: 4.5,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500&q=80",
    brand: "Doritos"
  },
  {
    name: "Pringles Original 110g",
    category: "Snacks",
    price: 120,
    rating: 4.6,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1621447504064-778f691c2b53?w=500&q=80",
    brand: "Pringles"
  },
  {
    name: "Oreo Original Sandwich Cookies 120g",
    category: "Snacks",
    price: 40,
    rating: 4.8,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&q=80",
    brand: "Oreo"
  },
  {
    name: "Act II Butter Popcorn",
    category: "Snacks",
    price: 50,
    rating: 4.5,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 20,
    imageUrl: "https://images.unsplash.com/photo-1585647347483-22b66260dfff?w=500&q=80",
    brand: "Act II"
  },

  // ─── GROCERY ─────────────────────────────────────────────────────────────
  {
    name: "Organic Bananas (1 Dozen)",
    category: "Grocery",
    price: 60,
    rating: 4.6,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 20,
    imageUrl: "https://images.unsplash.com/photo-1571501434320-f560e2060893?w=500&q=80",
    brand: "Fresh Farms"
  },
  {
    name: "Amul Taaza Milk 1L",
    category: "Grocery",
    price: 65,
    rating: 4.9,
    availabilityScore: 1.0,
    deliverySpeedMinutes: 10,
    imageUrl: "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=500&q=80",
    brand: "Amul"
  },
  {
    name: "Whole Wheat Bread 400g",
    category: "Grocery",
    price: 45,
    rating: 4.4,
    availabilityScore: 0.85,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500&q=80",
    brand: "Britannia"
  },
  {
    name: "Farm Fresh Eggs 6-pack",
    category: "Grocery",
    price: 50,
    rating: 4.7,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500&q=80",
    brand: "Eggcellence"
  },

  // ─── HYGIENE ─────────────────────────────────────────────────────────────
  {
    name: "Colgate MaxFresh Toothpaste 150g",
    category: "Hygiene",
    price: 90,
    rating: 4.7,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 20,
    imageUrl: "https://images.unsplash.com/photo-1559598467-f8b76c8105d0?w=500&q=80",
    brand: "Colgate"
  },
  {
    name: "Dettol Liquid Handwash 200ml",
    category: "Hygiene",
    price: 85,
    rating: 4.9,
    availabilityScore: 1.0,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1584483783702-8f192b00cd5c?w=500&q=80",
    brand: "Dettol"
  },
  {
    name: "Dove Cream Beauty Bathing Bar 100g",
    category: "Hygiene",
    price: 50,
    rating: 4.8,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=500&q=80",
    brand: "Dove"
  },

  // ─── PHARMA ──────────────────────────────────────────────────────────────
  {
    name: "Paracetamol Tablets 500mg (10s)",
    category: "Pharma",
    price: 20,
    rating: 4.9,
    availabilityScore: 1.0,
    deliverySpeedMinutes: 10,
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80",
    brand: "Cipla"
  },
  {
    name: "Band-Aid Washproof 20-pack",
    category: "Pharma",
    price: 50,
    rating: 4.6,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 10,
    imageUrl: "https://images.unsplash.com/photo-1626885934575-b46eb2c64db2?w=500&q=80",
    brand: "Johnson & Johnson"
  },
  {
    name: "Vicks VapoRub 50ml",
    category: "Pharma",
    price: 85,
    rating: 4.8,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=500&q=80",
    brand: "Vicks"
  },
  
  // ─── STATIONERY ──────────────────────────────────────────────────────────
  {
    name: "A4 Printer Paper 500 Sheets",
    category: "Stationery",
    price: 350,
    rating: 4.8,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 30,
    imageUrl: "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=500&q=80",
    brand: "JK Copier"
  },
  {
    name: "Cello Gripper Ball Pens (5-pack)",
    category: "Stationery",
    price: 50,
    rating: 4.5,
    availabilityScore: 0.85,
    deliverySpeedMinutes: 20,
    imageUrl: "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=500&q=80",
    brand: "Cello"
  },
  {
    name: "Classmate Notebook 140 Pages",
    category: "Stationery",
    price: 60,
    rating: 4.7,
    availabilityScore: 0.95,
    deliverySpeedMinutes: 15,
    imageUrl: "https://images.unsplash.com/photo-1531346878377-a541e4a113fb?w=500&q=80",
    brand: "Classmate"
  },

  // ─── ELECTRONICS ─────────────────────────────────────────────────────────
  {
    name: "Apple AirPods Pro (2nd Gen)",
    category: "Electronics",
    price: 24900,
    rating: 4.9,
    availabilityScore: 0.7,
    deliverySpeedMinutes: 45,
    imageUrl: "https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=500&q=80",
    brand: "Apple"
  },
  {
    name: "Anker 10000mAh Power Bank",
    category: "Electronics",
    price: 1500,
    rating: 4.6,
    availabilityScore: 0.85,
    deliverySpeedMinutes: 30,
    imageUrl: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80",
    brand: "Anker"
  },
  {
    name: "Logitech Wireless Mouse M185",
    category: "Electronics",
    price: 700,
    rating: 4.5,
    availabilityScore: 0.9,
    deliverySpeedMinutes: 25,
    imageUrl: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
    brand: "Logitech"
  },

  // ─── BOOKS ───────────────────────────────────────────────────────────────
  {
    name: "Atomic Habits by James Clear",
    category: "Books",
    price: 450,
    rating: 4.9,
    availabilityScore: 0.8,
    deliverySpeedMinutes: 30,
    imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=500&q=80",
    brand: "Penguin"
  },
  {
    name: "The Psychology of Money",
    category: "Books",
    price: 300,
    rating: 4.8,
    availabilityScore: 0.85,
    deliverySpeedMinutes: 30,
    imageUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&q=80",
    brand: "Harriman House"
  },
  {
    name: "Deep Work by Cal Newport",
    category: "Books",
    price: 350,
    rating: 4.7,
    availabilityScore: 0.8,
    deliverySpeedMinutes: 30,
    imageUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=500&q=80",
    brand: "Grand Central"
  },
  // ─── PARTY SHOWCASE ──────────────────────────────────────────────────────
  // BALLOONS
  { name: "Gold Chrome Balloons 50-pack", category: "Grocery", price: 150, rating: 4.8, availabilityScore: 0.9, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=500&q=80", brand: "PartyJoy" },
  { name: "Pastel Pink Balloons 100-pack", category: "Grocery", price: 200, rating: 4.5, availabilityScore: 0.85, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1506869640319-fea1a2789d55?w=500&q=80", brand: "PartyJoy" },
  { name: "Silver Confetti Balloons 20-pack", category: "Grocery", price: 250, rating: 4.6, availabilityScore: 0.8, deliverySpeedMinutes: 25, imageUrl: "https://images.unsplash.com/photo-1555546059-e24fc4e7b8f9?w=500&q=80", brand: "Celebrate" },
  { name: "Happy Birthday Foil Balloon Set", category: "Grocery", price: 300, rating: 4.7, availabilityScore: 0.95, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1605336111756-32d84950ce45?w=500&q=80", brand: "PartyJoy" },
  { name: "Blue Chrome Balloons 50-pack", category: "Grocery", price: 150, rating: 4.4, availabilityScore: 0.7, deliverySpeedMinutes: 30, imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&q=80", brand: "Celebrate" },
  { name: "Neon Party Balloons 30-pack", category: "Grocery", price: 180, rating: 4.9, availabilityScore: 1.0, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&q=80", brand: "PartyJoy" },

  // CHIPS & SNACKS (Party size)
  { name: "Lay's Party Pack Salted 150g", category: "Snacks", price: 60, rating: 4.8, availabilityScore: 0.9, deliverySpeedMinutes: 10, imageUrl: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=500&q=80", brand: "Lay's" },
  { name: "Doritos Party Size 150g", category: "Snacks", price: 100, rating: 4.6, availabilityScore: 0.85, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?w=500&q=80", brand: "Doritos" },
  { name: "Pringles Party Tube 150g", category: "Snacks", price: 150, rating: 4.5, availabilityScore: 0.9, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1621447504064-778f691c2b53?w=500&q=80", brand: "Pringles" },
  { name: "Bingo Mad Angles 130g", category: "Snacks", price: 50, rating: 4.4, availabilityScore: 0.95, deliverySpeedMinutes: 10, imageUrl: "https://images.unsplash.com/photo-1625937286074-9ca519d5d9df?w=500&q=80", brand: "Bingo" },
  { name: "Cheetos Flamin Hot Party Pack", category: "Snacks", price: 120, rating: 4.7, availabilityScore: 0.8, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1589178229977-ce6f2db1eab3?w=500&q=80", brand: "Cheetos" },
  { name: "Nachos with Jalapeno Dip 200g", category: "Snacks", price: 200, rating: 4.9, availabilityScore: 0.85, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=500&q=80", brand: "El Nacho" },

  // CANDLES
  { name: "Sparkle Birthday Candles 10-pack", category: "Grocery", price: 60, rating: 4.7, availabilityScore: 0.9, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1558694086-5085d7bb5e56?w=500&q=80", brand: "Celebrate" },
  { name: "Number '1' Gold Candle", category: "Grocery", price: 40, rating: 4.5, availabilityScore: 0.95, deliverySpeedMinutes: 10, imageUrl: "https://images.unsplash.com/photo-1554160410-b9dfc446bcbd?w=500&q=80", brand: "Celebrate" },
  { name: "Magic Relighting Candles", category: "Grocery", price: 80, rating: 4.3, availabilityScore: 0.8, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1601614742491-0e1273ff3a69?w=500&q=80", brand: "Celebrate" },
  { name: "Happy Birthday Letter Candles", category: "Grocery", price: 120, rating: 4.8, availabilityScore: 0.85, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1533827432537-70133748f5c8?w=500&q=80", brand: "PartyJoy" },
  { name: "Lotus Musical Flower Candle", category: "Grocery", price: 150, rating: 4.6, availabilityScore: 0.75, deliverySpeedMinutes: 25, imageUrl: "https://images.unsplash.com/photo-1627931320491-aa344dcff6d8?w=500&q=80", brand: "Celebrate" },
  { name: "Scented Vanilla Party Candle", category: "Grocery", price: 250, rating: 4.9, availabilityScore: 0.9, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=500&q=80", brand: "Lumina" },

  // CAKES
  { name: "Chocolate Truffle Cake 500g", category: "Grocery", price: 450, rating: 4.8, availabilityScore: 0.9, deliverySpeedMinutes: 30, imageUrl: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&q=80", brand: "Sweet Treats" },
  { name: "Black Forest Cake 1kg", category: "Grocery", price: 800, rating: 4.6, availabilityScore: 0.85, deliverySpeedMinutes: 35, imageUrl: "https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&q=80", brand: "Sweet Treats" },
  { name: "Pineapple Fresh Cream Cake 500g", category: "Grocery", price: 400, rating: 4.5, availabilityScore: 0.95, deliverySpeedMinutes: 30, imageUrl: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&q=80", brand: "BakeHouse" },
  { name: "Red Velvet Heart Cake 500g", category: "Grocery", price: 550, rating: 4.9, availabilityScore: 0.8, deliverySpeedMinutes: 40, imageUrl: "https://images.unsplash.com/photo-1616541823729-00a7bea3ccbc?w=500&q=80", brand: "Sweet Treats" },
  { name: "Butterscotch Cake 1kg", category: "Grocery", price: 750, rating: 4.7, availabilityScore: 0.9, deliverySpeedMinutes: 35, imageUrl: "https://images.unsplash.com/photo-1559620192-032c4bc4674e?w=500&q=80", brand: "BakeHouse" },
  { name: "Cupcake Assortment 6-pack", category: "Grocery", price: 300, rating: 4.8, availabilityScore: 0.95, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=500&q=80", brand: "BakeHouse" },

  // DECOR ITEMS
  { name: "Foil Fringe Curtain Gold", category: "Grocery", price: 200, rating: 4.5, availabilityScore: 0.9, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&q=80", brand: "PartyJoy" },
  { name: "Happy Birthday Banners", category: "Grocery", price: 150, rating: 4.7, availabilityScore: 0.95, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1600109968453-2bf53066601b?w=500&q=80", brand: "Celebrate" },
  { name: "Party Popper Confetti Shooters 2x", category: "Grocery", price: 180, rating: 4.8, availabilityScore: 0.85, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1496843916299-5904cb0c8e17?w=500&q=80", brand: "PartyJoy" },
  { name: "LED Fairy Lights 10m", category: "Grocery", price: 250, rating: 4.6, availabilityScore: 0.9, deliverySpeedMinutes: 20, imageUrl: "https://images.unsplash.com/photo-1513251287413-568ebba63f8e?w=500&q=80", brand: "Lumina" },
  { name: "Paper Tassel Garland DIY", category: "Grocery", price: 120, rating: 4.4, availabilityScore: 0.8, deliverySpeedMinutes: 25, imageUrl: "https://images.unsplash.com/photo-1520625345719-74d75866b1ba?w=500&q=80", brand: "Celebrate" },
  { name: "Party Hats & Props Set", category: "Grocery", price: 200, rating: 4.5, availabilityScore: 0.95, deliverySpeedMinutes: 15, imageUrl: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&q=80", brand: "PartyJoy" }
];

mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/amazonnow').then(async () => {
  console.log("🧹 Clearing old products...");
  // await Product.deleteMany({}); // commented out so we keep both!
  
  console.log(`🌱 Seeding ${RICH_PRODUCTS.length} rich products...`);
  for (const p of RICH_PRODUCTS) {
    // Normalize price (simple heuristic: assume category prices range from 10 to 500, except electronics)
    p._normalizedPrice = Math.min(1, Math.max(0, (p.price - 10) / (500 - 10)));
    await Product.create(p);
    console.log(`✅ Added: ${p.name}`);
  }
  
  console.log("🎉 Seeding complete!");
  process.exit(0);
}).catch(err => {
  console.error(err);
  process.exit(1);
});
