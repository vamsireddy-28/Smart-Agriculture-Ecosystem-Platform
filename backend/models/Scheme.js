const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  schemeName: String, type: String, description: String, eligibility: String, subsidyAmount: String
}, { timestamps: true });
module.exports = mongoose.model('Scheme', schema);