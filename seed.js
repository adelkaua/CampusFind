// WARNING: clears the three collections before inserting sample data
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const Category = require('./models/Category');
const Item = require('./models/Item');
const Claim = require('./models/Claim');

(async () => {
  await connectDB();
  await Promise.all([Category.deleteMany(), Item.deleteMany(), Claim.deleteMany()]);
  const cats = await Category.insertMany(['Electronics', 'Documents', 'Clothing', 'Accessories', 'Study supplies'].map((name) => ({ name })));
  const rows = [['Black earbuds', 0], ['Student ID card', 1], ['Grey hoodie', 2], ['Silver keychain', 3], ['Calculus notebook', 4],
    ['USB flash drive', 0], ['Library card', 1], ['Blue scarf', 2], ['Reading glasses', 3], ['Scientific calculator', 4],
    ['Phone charger', 0], ['Transcript folder', 1], ['Winter gloves', 2], ['Water bottle', 3], ['Pencil case', 4]];
  const places = ['Library', 'Canteen', 'Main hall', 'Gym', 'Room 204'];
  const items = await Item.insertMany(rows.map(([title, c], i) => ({
    title, category: cats[c]._id, status: i % 2 ? 'found' : 'lost', location: places[i % 5],
    date: new Date(Date.UTC(2026, 11, i + 1)), description: `${title}, last seen near: ${places[i % 5]}.`
  })));
  await Claim.insertMany([0, 1, 2, 3, 4].map((i) => ({ item: items[i]._id, name: `Sample Student ${i + 1}`,
    email: `student${i + 1}@example.com`, message: 'I can describe a distinctive mark on it.' })));
  console.log('Seed complete: 25 documents');
  await mongoose.disconnect();
})().catch(async (err) => { console.error(err.message); await mongoose.disconnect(); process.exitCode = 1; });
