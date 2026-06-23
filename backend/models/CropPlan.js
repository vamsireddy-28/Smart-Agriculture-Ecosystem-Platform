const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  location: String, soilType: String, landSize: Number, budget: Number,
  suggestedCrop: String, expectedYield: Number, expectedProfit: Number, riskPercentage: Number
}, { timestamps: true });
module.exports = mongoose.model('CropPlan', schema);