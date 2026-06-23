const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  cropName: String, todayPrice: Number, nextWeekPredictedPrice: Number, bestSellingTime: String
}, { timestamps: true });
module.exports = mongoose.model('PricePrediction', schema);