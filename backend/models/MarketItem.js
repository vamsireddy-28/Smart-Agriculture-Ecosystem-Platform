const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  cropName: String, quantity: Number, pricePerUnit: Number, isBulk: Boolean, status: { type: String, default: 'Available' }
}, { timestamps: true });
module.exports = mongoose.model('MarketItem', schema);