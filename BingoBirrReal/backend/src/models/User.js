const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, unique: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['player', 'admin', 'superadmin'], default: 'player' },
  referralCode: { type: String, unique: true },
  referredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  referrerBonusClaimed: { type: Boolean, default: false },
  status: { type: String, enum: ['active', 'suspended'], default: 'active' },
  balance: { type: Number, default: 0 },
  freeCards: { type: Number, default: 0 },
  freeClaims: { type: Map, of: Number, default: {} },
  luckyWheelClaims: { type: Map, of: Boolean, default: {} },
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.referralCode) {
    let code;
    do {
      code = Math.random().toString(36).substring(2, 8).toUpperCase();
    } while (await mongoose.model('User').findOne({ referralCode: code }));
    this.referralCode = code;
  }
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 12);
  }
  next();
});

userSchema.methods.comparePassword = async function(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toPublicJSON = function() {
  return {
    id: this._id,
    name: this.name,
    phone: this.phone,
    role: this.role,
    referralCode: this.referralCode,
    referredBy: this.referredBy,
    status: this.status,
    balance: this.balance,
    freeCards: this.freeCards,
    joinedAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', userSchema);
