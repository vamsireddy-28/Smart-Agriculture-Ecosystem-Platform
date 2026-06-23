const fs = require('fs');
const path = require('path');

const models = {
  'CropPlan.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  location: String, soilType: String, landSize: Number, budget: Number,
  suggestedCrop: String, expectedYield: Number, expectedProfit: Number, riskPercentage: Number
}, { timestamps: true });
module.exports = mongoose.model('CropPlan', schema);`,

  'DiseaseReport.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  imageUrl: String, predictedDisease: String, confidenceScore: Number, treatmentRecommendation: String
}, { timestamps: true });
module.exports = mongoose.model('DiseaseReport', schema);`,

  'MarketItem.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  sellerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  cropName: String, quantity: Number, pricePerUnit: Number, isBulk: Boolean, status: { type: String, default: 'Available' }
}, { timestamps: true });
module.exports = mongoose.model('MarketItem', schema);`,

  'Middleman.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String, company: String, phone: String, locationsCovered: [String], totalPurchases: Number
}, { timestamps: true });
module.exports = mongoose.model('Middleman', schema);`,

  'PricePrediction.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  cropName: String, todayPrice: Number, nextWeekPredictedPrice: Number, bestSellingTime: String
}, { timestamps: true });
module.exports = mongoose.model('PricePrediction', schema);`,

  'DemandForecast.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  cropName: String, trend: String, isShortage: Boolean, demandScore: Number
}, { timestamps: true });
module.exports = mongoose.model('DemandForecast', schema);`,

  'TransportBooking.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  vehicleType: String, origin: String, destination: String, status: String, driverPhone: String
}, { timestamps: true });
module.exports = mongoose.model('TransportBooking', schema);`,

  'Warehouse.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  name: String, location: String, totalCapacity: Number, usedCapacity: Number, qualityRating: String
}, { timestamps: true });
module.exports = mongoose.model('Warehouse', schema);`,

  'Scheme.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  schemeName: String, type: String, description: String, eligibility: String, subsidyAmount: String
}, { timestamps: true });
module.exports = mongoose.model('Scheme', schema);`,

  'FinanceRecord.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  type: String, amount: Number, description: String, date: Date, calculatedCreditScore: Number
}, { timestamps: true });
module.exports = mongoose.model('FinanceRecord', schema);`,

  'WeatherAlert.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  location: String, rainProbability: Number, temperature: Number, alertMessage: String
}, { timestamps: true });
module.exports = mongoose.model('WeatherAlert', schema);`,

  'ChatMessage.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  senderId: String, receiverId: String, message: String, isNegotiation: Boolean
}, { timestamps: true });
module.exports = mongoose.model('ChatMessage', schema);`,

  'AdminLog.js': `const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  action: String, description: String, severity: String, timestamp: { type: Date, default: Date.now }
}, { timestamps: true });
module.exports = mongoose.model('AdminLog', schema);`
};

Object.entries(models).forEach(([filename, content]) => {
  fs.writeFileSync(path.join(__dirname, 'models', filename), content);
  console.log('Created', filename);
});
