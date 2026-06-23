const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  action: String, description: String, severity: String, timestamp: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('AdminLog', schema);