const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  imageUrl: String, predictedDisease: String, confidenceScore: Number, treatmentRecommendation: String
}, { timestamps: true });
module.exports = mongoose.model('DiseaseReport', schema);