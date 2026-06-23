const express = require('express');
const router = express.Router();

const models = {
  CropPlan: require('../models/CropPlan'),
  DiseaseReport: require('../models/DiseaseReport'),
  MarketItem: require('../models/MarketItem'),
  Middleman: require('../models/Middleman'),
  PricePrediction: require('../models/PricePrediction'),
  DemandForecast: require('../models/DemandForecast'),
  TransportBooking: require('../models/TransportBooking'),
  Warehouse: require('../models/Warehouse'),
  Scheme: require('../models/Scheme'),
  FinanceRecord: require('../models/FinanceRecord'),
  WeatherAlert: require('../models/WeatherAlert'),
  ChatMessage: require('../models/ChatMessage'),
  AdminLog: require('../models/AdminLog')
};

Object.entries(models).forEach(([name, Model]) => {
  const routePath = '/' + name.toLowerCase();
  
  // GET all items for a model
  router.get(routePath, async (req, res) => {
    try {
      const items = await Model.find();
      res.json(items);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
});

module.exports = router;
