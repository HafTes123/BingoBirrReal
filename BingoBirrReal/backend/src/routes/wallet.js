const express = require('express');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

router.use(auth.required);

// ─── Get my transactions ───
router.get('/transactions', async (req, res) => {
  const transactions = await Transaction.find({ user: req.userId }).sort({ createdAt: -1 });
  res.json({ transactions, balance: req.user.balance, freeCards: req.user.freeCards });
});

// ─── Submit Deposit ───
router.post('/deposit', async (req, res) => {
  try {
    const { amount, method, transactionNumber, receiptName } = req.body;
    if (!amount || amount <= 0 || !transactionNumber) {
      return res.status(400).json({ error: 'Amount and transaction number required' });
    }

    const tx = await Transaction.create({
      user: req.userId,
      type: 'deposit',
      amount,
      method: method || 'Telebirr',
      transactionNumber,
      receiptName: receiptName || '',
      description: `Deposit submitted - pending review`,
      status: 'pending',
    });

    res.status(201).json({ transaction: tx, message: 'Deposit submitted for admin approval' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Submit Withdrawal ───
router.post('/withdraw', async (req, res) => {
  try {
    const { amount, method, bankAccount } = req.body;
    if (!amount || amount <= 0 || !bankAccount) {
      return res.status(400).json({ error: 'Amount and bank account required' });
    }

    if (req.user.balance < amount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Hold balance
    req.user.balance -= amount;
    await req.user.save();

    const tx = await Transaction.create({
      user: req.userId,
      type: 'withdraw',
      amount,
      method: method || 'Telebirr',
      bankAccount,
      transactionNumber: `WD-${Date.now()}`,
      description: 'Withdrawal submitted - pending review',
      status: 'pending',
    });

    res.status(201).json({ transaction: tx, balance: req.user.balance, message: 'Withdrawal submitted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Claim Free Cards ───
router.post('/free-cards', async (req, res) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const claims = req.user.freeClaims?.get(today) || 0;

    if (claims >= 2) return res.status(400).json({ error: 'Already claimed twice today' });

    req.user.freeCards += 3;
    req.user.freeClaims.set(today, claims + 1);
    await req.user.save();

    await Transaction.create({
      user: req.userId,
      type: 'free_card',
      amount: 0,
      description: '3 free cards claimed',
      status: 'completed',
    });

    res.json({ freeCards: req.user.freeCards, message: '3 free cards added!' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Claim Bingo Win ───
router.post('/claim-win', async (req, res) => {
  try {
    const { gameId, prize, pattern } = req.body;
    if (!prize || prize <= 0) return res.status(400).json({ error: 'Invalid prize' });

    req.user.balance += prize;
    await req.user.save();

    const tx = await Transaction.create({
      user: req.userId,
      type: 'win',
      amount: prize,
      method: pattern || 'BINGO',
      description: `Bingo win: ${prize.toLocaleString()} birr!`,
      status: 'completed',
    });

    res.json({ balance: req.user.balance, transaction: tx });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
