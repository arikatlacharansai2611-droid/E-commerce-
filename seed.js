require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');
const Product = require('./models/Product');

const seed = async () => {
  await connectDB();

  await User.deleteMany();
  await Product.deleteMany();

  await User.create({
    name: 'Admin User',
    email: 'admin@example.com',
    password: 'admin123',
    role: 'admin',
  });

  await User.create({
    name: 'Test User',
    email: 'user@example.com',
    password: 'user123',
    role: 'user',
  });

  await Product.insertMany([
    {
      name: 'Wireless Headphones',
      description: 'Over-ear Bluetooth headphones with noise cancellation.',
      price: 2499,
      category: 'Electronics',
      stock: 25,
      imageUrl: 'https://via.placeholder.com/300x300?text=Headphones',
    },
    {
      name: 'Smart Watch',
      description: 'Fitness tracking smart watch with heart-rate monitor.',
      price: 3499,
      category: 'Electronics',
      stock: 15,
      imageUrl: 'https://via.placeholder.com/300x300?text=Smart+Watch',
    },
    {
      name: 'Running Shoes',
      description: 'Lightweight running shoes for everyday training.',
      price: 1899,
      category: 'Footwear',
      stock: 40,
      imageUrl: 'https://via.placeholder.com/300x300?text=Running+Shoes',
    },
    {
      name: 'Backpack',
      description: 'Water-resistant 25L backpack with laptop sleeve.',
      price: 1299,
      category: 'Accessories',
      stock: 30,
      imageUrl: 'https://via.placeholder.com/300x300?text=Backpack',
    },
    {
      name: 'Coffee Maker',
      description: 'Programmable drip coffee maker, 12-cup capacity.',
      price: 2199,
      category: 'Home',
      stock: 20,
      imageUrl: 'https://via.placeholder.com/300x300?text=Coffee+Maker',
    },
    {
      name: 'Desk Lamp',
      description: 'LED desk lamp with adjustable brightness.',
      price: 899,
      category: 'Home',
      stock: 35,
      imageUrl: 'https://via.placeholder.com/300x300?text=Desk+Lamp',
    },
  ]);

  console.log('Database seeded successfully');
  mongoose.connection.close();
};

seed();
