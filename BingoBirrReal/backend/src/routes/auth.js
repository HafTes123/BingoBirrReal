const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Transaction = require('../models/Transaction');
const auth = require('../middleware/auth');
const router = express.Router();

function generateToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

// ─── Register Player ───
router.post('/register', async (req, res) => {
  try {
    const { name, phone, password, referralCode } = req.body;

    if (!name || !phone || !password) return res.status(400).json({ error: 'Name, phone, and password required' });
    if (password.length < 4) return res.status(400).json({ error: 'Password min 4 chars' });
    if (phone.length < 7) return res.status(400).json({ error: 'Invalid phone number' });

    const existing = await User.findOne({ phone: phone.toLowerCase().trim() });
    if (existing) return res.status(409).json({ error: 'Phone already registered' });

    let referredBy = null;
    let referrerBonusClaimed = false;

    if (referralCode) {
      const referrer = await User.findOne({ referralCode: referralCode.toUpperCase(), role: 'player' });
      if (referrer) {
        referredBy = referrer._id;
        referrerBonusClaimed = true;
        // Award referrer 50 birr
        referrer.balance += 50;
        await referrer.save();
        await Transaction.create({
          user: referrer._id,
          type: 'win',
          amount: 50,
          description: `Referral bonus: ${name} joined`,
          status: 'completed',
        });
      }
    }

    const user = await User.create({
      name: name.trim(),
      phone: phone.trim().toLowerCase(),
      password,
      role: 'player',
      referredBy,
      referrerBonusClaimed,
    });

    const token = generateToken(user);
    res.status(201).json({ token, user: user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Login ───
router.post('/login', async (req, res) => {
  try {
    const { phone, password } = req.body;
    if (!phone || !password) return res.status(400).json({ error: 'Phone and password required' });

    const user = await User.findOne({ phone: phone.trim().toLowerCase() });
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    if (user.status !== 'active') return res.status(403).json({ error: 'Account suspended' });

    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({ token, user: user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Get Current User ───
router.get('/me', auth.required, async (req, res) => {
  res.json({ user: req.user.toPublicJSON() });
});

// ─── Update Profile ───
router.put('/profile', auth.required, async (req, res) => {
  try {
    const { name, phone } = req.body;
    if (req.user.role !== 'player') return res.status(403).json({ error: 'Players only' });

    if (name && name.trim().length < 2) return res.status(400).json({ error: 'Name too short' });
    if (phone && phone.trim().length < 7) return res.status(400).json({ error: 'Invalid phone' });

    const existing = await User.findOne({ phone: phone?.trim().toLowerCase(), _id: { $ne: req.userId } });
    if (existing) return res.status(409).json({ error: 'Phone already taken' });

    if (name) req.user.name = name.trim();
    if (phone) req.user.phone = phone.trim().toLowerCase();
    await req.user.save();

    res.json({ user: req.user.toPublicJSON() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ─── Change Password ───
router.put('/password', auth.required, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    if (!currentPassword || !newPassword) return res.status(400).json({ error: 'Both passwords required' });

    const match = await req.user.comparePassword(currentPassword);
    if (!match) return res.status(401).json({ error: 'Current password incorrect' });

    req.user.password = newPassword;
    await req.user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
