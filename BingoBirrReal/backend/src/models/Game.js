const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameAm: { type: String, default: '' },
  gameType: { type: String, enum: ['pool', 'fixed', 'fast'], required: true },
  ballCount: { type: Number, enum: [75, 90], default: 75 },
  cardPrice: { type: Number, required: true },
  maxCards: { type: Number, default: 0 }, // 0 = unlimited
  fixedPrize: { type: Number, default: 0 },
  poolPercent: { type: Number, default: 70 },
  patterns: [{ type: String }],
  maxPlayers: { type: Number, default: 0 }, // 0 = unlimited
  status: { type: String, enum: ['waiting', 'playing', 'paused', 'finished'], default: 'waiting' },
  waitTimer: { type: Number, default: 180 },
  startsAt: { type: String, default: 'Live' },
  description: { type: String, default: '' },
  totalCardsSold: { type: Number, default: 0 },
  players: { type: Number, default: 0 },
  calledNumbers: [{ type: Number }],
  currentNumber: { type: Number, default: null },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

module.exports = mongoose.model('Game', gameSchema);
