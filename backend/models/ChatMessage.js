const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  senderId: String, receiverId: String, message: String, isNegotiation: Boolean
}, { timestamps: true });
module.exports = mongoose.model('ChatMessage', schema);