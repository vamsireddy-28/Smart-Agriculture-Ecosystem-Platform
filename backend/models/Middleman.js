const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String, company: String, phone: String, locationsCovered: [String], totalPurchases: Number
}, { timestamps: true });
module.exports = mongoose.model('Middleman', schema);