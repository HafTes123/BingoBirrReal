require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');
const Game = require('./src/models/Game');

const MONGO_URI = process.env.MONGODB_URI;

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB for seeding...');

  // Create Super Admin
  const superAdmin = await User.create({
    name: 'Super Admin',
    phone: 'super@bingobirr.et',
    password: 'super123',
    role: 'superadmin',
  });
  console.log(`✅ Super Admin created: super@bingobirr.et / super123`);

  // Create Admin
  const admin = await User.create({
    name: 'BingoBirr Admin',
    phone: 'admin@bingobirr.et',
    password: 'admin123',
    role: 'admin',
  });
  console.log(`✅ Admin created: admin@bingobirr.et / admin123`);

  // Create a demo player
  const player = await User.create({
    name: 'Hana Bekele',
    phone: '0911001122',
    password: 'player123',
    role: 'player',
    balance: 200,
    freeCards: 6,
  });
  console.log(`✅ Demo player: 0911001122 / player123 (200 birr, 6 free cards)`);

  // Create sample games
  const games = [
    { name: 'BingoBirr Pool', nameAm: 'ቢንጎብር ገንዳ', gameType: 'pool', cardPrice: 20, poolPercent: 70, patterns: ['any_line','x_pattern'], maxPlayers: 0, waitTimer: 180 },
    { name: 'BingoBirr Fixed', nameAm: 'ቢንጎብር ቋሚ', gameType: 'fixed', cardPrice: 25, fixedPrize: 5000, patterns: ['any_line','corners','full_house'], maxPlayers: 0, waitTimer: 300 },
    { name: 'BingoBirr Fast', nameAm: 'ቢንጎብር ፈጣን', gameType: 'fast', cardPrice: 10, poolPercent: 80, patterns: ['any_line'], maxCards: 2, maxPlayers: 150, waitTimer: 300 },
  ];

  for (const g of games) {
    await Game.create({ ...g, createdBy: superAdmin._id });
  }
  console.log(`✅ ${games.length} sample games created`);

  console.log('\n🚀 Seeding complete! Start the backend with: npm start');
  process.exit(0);
}

seed().catch(err => {
  console.error('Seeding error:', err);
  process.exit(1);
});
