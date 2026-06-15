import mongoose from 'mongoose';
import Product from '../src/models/Product.js';

const SEED_PRODUCTS = [
  {
    name: "Lay's Classic Salted 90g",
    category: "Snacks",
    price: 30,
    rating: 4.7,
    availability: 1.0,
    tags: ["chips", "snacks", "salted"],
    imageUrl: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" 
  },
  {
    name: "Pringles Original 110g",
    category: "Snacks",
    price: 120,
    rating: 4.6,
    availability: 0.9,
    tags: ["chips", "snacks", "pringles"],
    imageUrl: "https://images.unsplash.com/photo-1621447504064-778f691c2b53?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Doritos Nacho Cheese 100g",
    category: "Snacks",
    price: 80,
    rating: 4.5,
    availability: 0.95,
    tags: ["chips", "snacks", "doritos", "nacho"],
    imageUrl: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  },
  {
    name: "Dairy Milk Silk 150g",
    category: "Snacks",
    price: 180,
    rating: 4.9,
    availability: 1.0,
    tags: ["chocolate", "snacks", "dairy milk", "silk"],
    imageUrl: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60"
  }
];

mongoose.connect('mongodb://localhost:27017/amazonnow').then(async () => {
  for (const p of SEED_PRODUCTS) {
    const exists = await Product.findOne({ name: p.name });
    if (!exists) {
      await Product.create(p);
      console.log("Seeded:", p.name);
    } else {
      await Product.updateOne({ name: p.name }, { $set: p });
      console.log("Updated:", p.name);
    }
  }
  process.exit(0);
});
