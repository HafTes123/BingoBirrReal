const express = require('express');
const User = require('../models/User');
const Game = require('../models/Game');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

// ─── All routes require admin ───
router.use(auth.required, auth.admin);

// ─── Dashboard Stats ───
router.get('/dashboard', async (req, res) => {
  const players = await User.countDocuments({ role: 'player' });
  const adminsCount = await User.countDocuments({ role: { $in: ['admin', 'superadmin'] } });
  const activeGames = await Game.countDocuments({ status: { $in: ['waiting', 'playing', 'paused'] } });
  const pendingTransactions = await Transaction.countDocuments({ status: 'pending' });

  const approved = await Transaction.find({ status: 'completed' });
  const totalDeposits = approved.filter(t => t.type === 'deposit').reduce((s, t) => s + t.amount, 0);
  const totalWithdrawals = approved.filter(t => t.type === 'withdraw').reduce((s, t) => s + t.amount, 0);

  res.json({
    players,
    adminsCount,
    activeGames,
    pendingTransactions,
    totalDeposits,
    totalWithdrawals,
  });
});

// ─── List Players (Admin sees only players) ───
router.get('/players', async (req, res) => {
  const players = await User.find({ role: 'player' }).sort({ createdAt: -1 });
  res.json({ players: players.map(u => u.toPublicJSON()) });
});

// ─── List All Users (Superadmin only) ───
router.get('/users', auth.superadmin, async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ users: users.map(u => u.toPublicJSON()) });
});

// ─── Create Admin (Superadmin only) ───
router.post('/create-admin', auth.superadmin, async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
    if (password.length < 4) return res.status(400).json({ error: 'Password min 4 chars' });

    const existing = await User.findOne({ phone: email.trim().toLowerCase() });
    if (existing) return res.status(409).json({ error: 'Email already registered' });

    const admin = await User.create({
      name: name.trim(),
      phone: email.trim().toLowerCase(),
      password,
      role: 'admin',
    });

    res.status(201).json({ admin: admin.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Payment Requests ───
router.get('/payment-requests', async (req, res) => {
  const requests = await Transaction.find({ type: { $in: ['deposit', 'withdraw'] }, status: 'pending' })
    .populate('user', 'name phone')
    .sort({ createdAt: -1 });
  res.json({ requests });
});

// ─── Approve Transaction ───
router.post('/approve/:transactionId', async (req, res) => {
  try {
    const tx = await Transaction.findById(req.params.transactionId).populate('user');
    if (!tx) return res.status(404).json({ error: 'Transaction not found' });
    if (tx.status !== 'pending') return res.status(400).json({ error: 'Already processed' });

    if (tx.type === 'deposit') {
      tx.user.balance += tx.amount;
    } else if (tx.type === 'withdraw') {
      // Already deducted, just complete
    }

    tx.status = 'completed';
    tx.reviewedAt = new Date();
    await tx.save();
    await tx.user.save();

    res.json({ message: 'Transaction approved', transaction: tx });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Reject Transaction ───
router.post('/reject/:transactionId', async (req, res) => {
  try {
    const { note } = req.body;
    const tx = await Transaction.findById(req.params.transactionId).populate('user');
    if (!tx) return res.status(404).json({ error: 'Transaction not found' });
    if (tx.status !== 'pending') return res.status(400).json({ error: 'Already processed' });

    if (tx.type === 'withdraw') {
      // Refund the held balance
      tx.user.balance += tx.amount;
    }

    tx.status = 'rejected';
    tx.adminNote = note || 'Rejected by admin';
    tx.reviewedAt = new Date();
    await tx.save();
    await tx.user.save();

    res.json({ message: 'Transaction rejected', transaction: tx });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Recent Winners (for live ticker) ───
router.get('/recent-winners', async (req, res) => {
  const wins = await Transaction.find({ type: 'win', status: 'completed' })
    .populate('user', 'name')
    .sort({ createdAt: -1 })
    .limit(8);
  res.json({ winners: wins.map(w => ({
    id: w._id,
    userName: w.user?.name || 'Anonymous',
    amount: w.amount,
    time: w.createdAt,
  }))});
});

module.exports = router;
