const express = require('express');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

const PRIZES = [
  { type: 'try_again', label: 'Try Again', amount: 0, weight: 20 },
  { type: 'free_cards', label: '1 Free Card', amount: 1, weight: 15 },
  { type: 'money', label: '10 Birr', amount: 10, weight: 30 },
  { type: 'money', label: '25 Birr', amount: 25, weight: 20 },
  { type: 'money', label: '50 Birr', amount: 50, weight: 8 },
  { type: 'free_cards', label: '3 Free Cards', amount: 3, weight: 4 },
  { type: 'money', label: '100 Birr', amount: 100, weight: 2 },
  { type: 'money', label: '1,000 Birr', amount: 1000, weight: 0.8 },
  { type: 'money', label: '5,000 Birr', amount: 5000, weight: 0.2 },
];

function spin() {
  const totalWeight = PRIZES.reduce((s, p) => s + p.weight, 0);
  let rand = Math.random() * totalWeight;
  for (const prize of PRIZES) {
    rand -= prize.weight;
    if (rand <= 0) return prize;
  }
  return PRIZES[0];
}

router.use(auth.required);

// ─── Spin the Wheel ───
router.post('/spin', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    if (req.user.luckyWheelClaims?.get(today)) {
      return res.status(400).json({ error: 'Already spun today. Come back tomorrow!' });
    }

    const prize = spin();

    req.user.luckyWheelClaims.set(today, true);

    let message = '';
    if (prize.type === 'try_again') {
      message = 'Try again tomorrow!';
    } else if (prize.type === 'free_cards') {
      req.user.freeCards += prize.amount;
      message = `You won ${prize.amount} free cards!`;
      await Transaction.create({ user: req.userId, type: 'free_card', amount: 0, description: `Lucky Wheel: ${prize.amount} free cards`, status: 'completed' });
    } else {
      req.user.balance += prize.amount;
      message = `You won ${prize.amount} birr!`;
      await Transaction.create({ user: req.userId, type: 'win', amount: prize.amount, description: 'Lucky Wheel spin win!', status: 'completed' });
    }

    await req.user.save();

    res.json({
      prize: {
        type: prize.type,
        label: prize.label,
        amount: prize.amount,
      },
      balance: req.user.balance,
      freeCards: req.user.freeCards,
      message,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Check if spun today ───
router.get('/status', async (req, res) => {
  const today = new Date().toISOString().split('T')[0];
  const hasSpun = !!req.user.luckyWheelClaims?.get(today);
  res.json({ hasSpun, balance: req.user.balance, freeCards: req.user.freeCards });
});

module.exports = router;
