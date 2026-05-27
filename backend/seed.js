const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Cart = require('./models/Cart');
const Order = require('./models/Order');

// Load environment variables
dotenv.config();

const connStr = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/quickcart';

const products = [
  {
    name: "QuickCore Wireless Headphones",
    price: 89.99,
    description: "Premium active noise-canceling over-ear headphones with 40-hour battery life, high-fidelity sound, and an ultra-comfortable ergonomic design.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60",
    stock: 25,
    rating: 4.8
  },
  {
    name: "SmartTrack Fitness Watch",
    price: 129.99,
    description: "Track your health and daily activities with heart rate tracking, GPS mapping, sleep quality assessment, and an elegant waterproof OLED display.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=60",
    stock: 15,
    rating: 4.5
  },
  {
    name: "Vanguard Tech Backpack",
    price: 59.99,
    description: "Minimalist waterproof travel backpack with a dedicated padded 15.6-inch laptop pocket, built-in USB charging connector, and hidden anti-theft zipper compartments.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=60",
    stock: 30,
    rating: 4.6
  },
  {
    name: "AeroKnit Comfort Sneakers",
    price: 74.99,
    description: "Breathable knit running shoes equipped with shock-absorbing foam soles, responsive energy-return structure, and modern aesthetics.",
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&auto=format&fit=crop&q=60",
    stock: 20,
    rating: 4.7
  },
  {
    name: "Modern Ceramic Coffee Mug Set",
    price: 34.99,
    description: "Set of 4 matte stoneware ceramic mugs with tactile wooden handles, designed to retain temperature for morning coffees and afternoon teas.",
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=60",
    stock: 40,
    rating: 4.4
  },
  {
    name: "Nordic Minimalist Desk Lamp",
    price: 49.99,
    description: "Sleek industrial desk lamp constructed from matte steel and natural ash wood, featuring touch-controlled dimming levels and warm comforting LED glow.",
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=60",
    stock: 12,
    rating: 4.3
  },
  {
    name: "Polarized Premium Sunglasses",
    price: 45.00,
    description: "Classic retro design sunglasses with polarized UV400 protective lenses and a lightweight, durable tortoiseshell frame.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=60",
    stock: 18,
    rating: 4.5
  },
  {
    name: "Sleek Leather Trifold Wallet",
    price: 29.99,
    description: "Handcrafted top-grain genuine leather wallet with advanced RFID security blocking cards, featuring 8 slots and a slim, low-profile pocket profile.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&auto=format&fit=crop&q=60",
    stock: 50,
    rating: 4.6
  }
];

const seedData = async () => {
  try {
    console.log("Connecting to database for seeding...");
    await mongoose.connect(connStr);
    console.log("Successfully connected! Cleaning old data...");

    // Clear old data
    await User.deleteMany();
    await Product.deleteMany();
    await Cart.deleteMany();
    await Order.deleteMany();
    console.log("Cleared collections.");

    // Create User passwords
    console.log("Hashing passwords for sample accounts...");
    const userSalt = await bcrypt.genSalt(10);
    const adminPassword = await bcrypt.hash('admin123', userSalt);
    const userPassword = await bcrypt.hash('user123', userSalt);

    // Create Sample Users
    const createdUsers = await User.create([
      {
        name: "QuickCart Admin",
        email: "admin@quickcart.com",
        password: adminPassword,
        role: "admin"
      },
      {
        name: "Jane Customer",
        email: "user@quickcart.com",
        password: userPassword,
        role: "user"
      }
    ]);
    console.log(`Created accounts:`);
    console.log(`- Admin: admin@quickcart.com (password: admin123)`);
    console.log(`- Customer: user@quickcart.com (password: user123)`);

    // Create Sample Products
    const createdProducts = await Product.insertMany(products);
    console.log(`Successfully seeded ${createdProducts.length} high-quality products.`);

    console.log("Database successfully seeded!");
    process.exit(0);
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
