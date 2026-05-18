const express = require('express');
const Game = require('../models/Game');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

// ─── Get Active (waiting) Games ───
router.get('/', async (req, res) => {
  const games = await Game.find({ status: 'waiting' }).sort({ createdAt: -1 });
  res.json({ games });
});

// ─── Get all games (admin) ───
router.get('/all', auth.required, auth.admin, async (req, res) => {
  const games = await Game.find().sort({ createdAt: -1 });
  res.json({ games });
});

// ─── Create Game (admin) ───
router.post('/', auth.required, auth.admin, async (req, res) => {
  try {
    const {
      name, nameAm, gameType, ballCount, cardPrice, maxCards,
      fixedPrize, poolPercent, patterns, maxPlayers, waitTimer,
      startsAt, description
    } = req.body;

    const today = new Date().toISOString().split('T')[0];
    const fullHouseToday = await Game.countDocuments({
      patterns: 'full_house',
      createdAt: { $gte: new Date(today), $lt: new Date(today + 'T23:59:59.999Z') },
    });

    const finalPatterns = fullHouseToday >= 2 && patterns?.includes('full_house')
      ? patterns.filter(p => p !== 'full_house')
      : patterns || ['any_line'];

    const game = await Game.create({
      name, nameAm, gameType,
      ballCount: ballCount || 75,
      cardPrice: Math.max(1, cardPrice),
      maxCards: gameType === 'fast' ? Math.max(1, maxCards || 1) : 0,
      fixedPrize: gameType === 'fixed' ? Math.max(0, fixedPrize) : 0,
      poolPercent: gameType !== 'fixed' ? Math.min(100, Math.max(1, poolPercent || 70)) : 0,
      patterns: gameType === 'fast' ? ['any_line'] : finalPatterns,
      maxPlayers: gameType === 'fast' ? (maxPlayers || 150) : 0,
      waitTimer: Math.max(60, (waitTimer || 3) * 60),
      startsAt: startsAt || 'Live',
      description,
      createdBy: req.userId,
    });

    res.status(201).json({ game });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Buy Cards (player) ───
router.post('/:gameId/buy', auth.required, async (req, res) => {
  try {
    const game = await Game.findById(req.params.gameId);
    if (!game) return res.status(404).json({ error: 'Game not found' });
    if (game.status !== 'waiting') return res.status(400).json({ error: 'Game is not accepting cards' });

    const count = Math.min(Math.max(1, req.body.count || 1), 100);
    if (game.gameType === 'fast' && game.totalCardsSold + count > game.maxPlayers) {
      return res.status(400).json({ error: `Only ${Math.max(0, game.maxPlayers - game.totalCardsSold)} cards left` });
    }

    const freeUsed = Math.min(req.user.freeCards, count);
    const paidCards = count - freeUsed;
    const cost = game.cardPrice * paidCards;
    if (cost > req.user.balance) return res.status(400).json({ error: 'Insufficient balance' });

    // Deduct
    req.user.balance -= cost;
    req.user.freeCards = Math.max(0, req.user.freeCards - freeUsed);
    await req.user.save();

    game.totalCardsSold += count;
    game.players += 1;
    await game.save();

    await Transaction.create({
      user: req.userId,
      type: 'bet',
      amount: cost,
      method: 'game_card_purchase',
      description: `${game.name} · ${count} card${count > 1 ? 's' : ''}`,
      status: 'completed',
    });

    res.json({
      game,
      balance: req.user.balance,
      freeCards: req.user.freeCards,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Admin Controls: Start / Pause / Resume / Stop ───
router.put('/:gameId/start', auth.required, auth.admin, async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.gameId, { status: 'playing' }, { new: true });
  if (!game) return res.status(404).json({ error: 'Game not found' });
  res.json({ game });
});

router.put('/:gameId/pause', auth.required, auth.admin, async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.gameId, { status: 'paused' }, { new: true });
  res.json({ game });
});

router.put('/:gameId/resume', auth.required, auth.admin, async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.gameId, { status: 'playing' }, { new: true });
  res.json({ game });
});

router.put('/:gameId/stop', auth.required, auth.admin, async (req, res) => {
  const game = await Game.findByIdAndUpdate(req.params.gameId, { status: 'finished' }, { new: true });
  res.json({ game });
});

module.exports = router;
