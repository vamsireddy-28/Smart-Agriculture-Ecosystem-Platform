const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String, location: String, totalCapacity: Number, usedCapacity: Number, qualityRating: String
}, { timestamps: true });
module.exports = mongoose.model('Warehouse', schema);