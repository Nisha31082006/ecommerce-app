const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Product.deleteMany({});

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@shop.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create regular user
    await User.create({
      name: 'John Doe',
      email: 'user@shop.com',
      password: 'user123',
      role: 'user',
    });

    // Create products
    await Product.insertMany([
      {
        name: 'iPhone 15 Pro',
        description: 'Latest iPhone with titanium design, A17 Pro chip, and 48MP camera system.',
        price: 89999,
        image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
        stock: 25,
        category: 'Electronics',
        createdBy: admin._id,
      },
      {
        name: 'Samsung Galaxy S24',
        description: 'Flagship Android phone with AI features, 200MP camera, and 7 years of updates.',
        price: 79999,
        image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
        stock: 30,
        category: 'Electronics',
        createdBy: admin._id,
      },
      {
        name: 'Sony WH-1000XM5',
        description: 'Industry-leading noise canceling wireless headphones with 30-hour battery life.',
        price: 29990,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
        stock: 50,
        category: 'Electronics',
        createdBy: admin._id,
      },
      {
        name: 'MacBook Air M3',
        description: '13-inch MacBook Air with M3 chip, 18-hour battery life, and stunning Liquid Retina display.',
        price: 114900,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500',
        stock: 15,
        category: 'Computers',
        createdBy: admin._id,
      },
      {
        name: 'Nike Air Max 270',
        description: 'Comfortable running shoes with large Max Air unit for cushioning and style.',
        price: 12995,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
        stock: 100,
        category: 'Footwear',
        createdBy: admin._id,
      },
      {
        name: 'Levi\'s 501 Jeans',
        description: 'Original straight fit jeans with button fly. Iconic American style since 1873.',
        price: 3999,
        image: 'https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=500',
        stock: 75,
        category: 'Clothing',
        createdBy: admin._id,
      },
      {
        name: 'Instant Pot Duo 7-in-1',
        description: 'Multi-cooker that replaces 7 kitchen appliances. Pressure cook, slow cook, rice cook and more.',
        price: 8999,
        image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500',
        stock: 40,
        category: 'Kitchen',
        createdBy: admin._id,
      },
      {
        name: 'Kindle Paperwhite',
        description: 'Waterproof e-reader with 6.8" display, adjustable warm light, and weeks of battery.',
        price: 14999,
        image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500',
        stock: 60,
        category: 'Electronics',
        createdBy: admin._id,
      },
    ]);

    console.log('✅ Seed data inserted successfully!');
    console.log('');
    console.log('Demo Accounts:');
    console.log('  Admin - email: admin@shop.com | password: admin123');
    console.log('  User  - email: user@shop.com  | password: user123');
    process.exit(0);
  } catch (error) {
    console.error('Seed failed:', error);
    process.exit(1);
  }
};

seedData();
