const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  type: String, amount: Number, description: String, date: Date, calculatedCreditScore: Number
}, { timestamps: true });
module.exports = mongoose.model('FinanceRecord', schema);