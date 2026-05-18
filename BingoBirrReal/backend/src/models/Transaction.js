const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, enum: ['deposit', 'withdraw', 'bet', 'win', 'refund', 'free_card'], required: true },
  amount: { type: Number, required: true },
  method: { type: String, default: '' },
  description: { type: String, default: '' },
  status: { type: String, enum: ['pending', 'completed', 'rejected'], default: 'pending' },
  reference: { type: String, default: '' },
  receiptName: { type: String, default: '' },
  bankAccount: { type: String, default: '' },
  transactionNumber: { type: String, default: '' },
  adminNote: { type: String, default: '' },
  reviewedAt: { type: Date, default: null },
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
