const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  location: String, rainProbability: Number, temperature: Number, alertMessage: String
}, { timestamps: true });
module.exports = mongoose.model('WeatherAlert', schema);