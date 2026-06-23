const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  cropName: String, trend: String, isShortage: Boolean, demandScore: Number
}, { timestamps: true });
module.exports = mongoose.model('DemandForecast', schema);