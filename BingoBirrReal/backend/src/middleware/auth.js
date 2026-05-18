const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = {
  // Verify JWT and attach user to req
  required: async (req, res, next) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      if (!token) return res.status(401).json({ error: 'Authentication required' });

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.id);
      if (!user || user.status !== 'active') return res.status(401).json({ error: 'User not found or inactive' });

      req.user = user;
      req.userId = user._id;
      next();
    } catch (err) {
      res.status(401).json({ error: 'Invalid token' });
    }
  },

  // Require admin or superadmin role
  admin: (req, res, next) => {
    if (req.user.role !== 'admin' && req.user.role !== 'superadmin') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    next();
  },

  // Require superadmin role
  superadmin: (req, res, next) => {
    if (req.user.role !== 'superadmin') {
      return res.status(403).json({ error: 'Super admin access required' });
    }
    next();
  },
};

module.exports = auth;
