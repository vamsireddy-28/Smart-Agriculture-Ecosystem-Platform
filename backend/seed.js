const mongoose = require('mongoose');
require('dotenv').config();

// Import all models
const Farmer = require('./models/Farmer');
const Crop = require('./models/Crop');
const CropPlan = require('./models/CropPlan');
const DiseaseReport = require('./models/DiseaseReport');
const MarketItem = require('./models/MarketItem');
const Middleman = require('./models/Middleman');
const PricePrediction = require('./models/PricePrediction');
const DemandForecast = require('./models/DemandForecast');
const TransportBooking = require('./models/TransportBooking');
const Warehouse = require('./models/Warehouse');
const Scheme = require('./models/Scheme');
const FinanceRecord = require('./models/FinanceRecord');
const WeatherAlert = require('./models/WeatherAlert');
const ChatMessage = require('./models/ChatMessage');
const AdminLog = require('./models/AdminLog');

const seedData = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI, {});
        console.log('Connected!');

        console.log('Clearing existing data for all 15 features...');
        const models = [Farmer, Crop, CropPlan, DiseaseReport, MarketItem, Middleman, PricePrediction, DemandForecast, TransportBooking, Warehouse, Scheme, FinanceRecord, WeatherAlert, ChatMessage, AdminLog];
        for (let model of models) {
            await model.deleteMany();
        }

        console.log('Inserting sample farmers...');
        const farmers = await Farmer.insertMany([
            { name: 'Ramesh Kumar', phone: '9876543210', location: { state: 'Andhra Pradesh', district: 'Guntur', village: 'Tenali' }, landDetails: { areaInAcres: 5.5, soilType: 'Black Soil' } },
            { name: 'Suresh Singh', phone: '8765432109', location: { state: 'Punjab', district: 'Ludhiana', village: 'Doraha' }, landDetails: { areaInAcres: 12, soilType: 'Alluvial Soil' } }
        ]);

        console.log('Inserting sample crops...');
        await Crop.insertMany([
            { farmerId: farmers[0]._id, cropName: 'Cotton', season: 'Kharif', areaPlanted: 5, expectedYield: 50, status: 'Growing' },
            { farmerId: farmers[1]._id, cropName: 'Wheat', season: 'Rabi', areaPlanted: 10, expectedYield: 200, status: 'Harvested' }
        ]);

        console.log('Inserting Crop Plans...');
        await CropPlan.insertMany([
            { farmerId: farmers[0]._id, location: 'Guntur', soilType: 'Black Soil', landSize: 5, budget: 50000, suggestedCrop: 'Chilli', expectedYield: 40, expectedProfit: 120000, riskPercentage: 15 },
            { farmerId: farmers[1]._id, location: 'Ludhiana', soilType: 'Alluvial Soil', landSize: 10, budget: 100000, suggestedCrop: 'Rice', expectedYield: 180, expectedProfit: 200000, riskPercentage: 10 }
        ]);

        console.log('Inserting Disease Reports...');
        await DiseaseReport.insertMany([
            { farmerId: farmers[0]._id, imageUrl: 'leaf_spot.jpg', predictedDisease: 'Bacterial Leaf Spot', confidenceScore: 92, treatmentRecommendation: 'Apply Copper Fungicide' },
            { farmerId: farmers[1]._id, imageUrl: 'wheat_rust.jpg', predictedDisease: 'Wheat Rust', confidenceScore: 88, treatmentRecommendation: 'Use Triazole fungicides immediately' }
        ]);

        console.log('Inserting Market Items...');
        await MarketItem.insertMany([
            { sellerId: farmers[0]._id, cropName: 'Cotton', quantity: 20, pricePerUnit: 7000, isBulk: true, status: 'Available' },
            { sellerId: farmers[1]._id, cropName: 'Wheat', quantity: 150, pricePerUnit: 2200, isBulk: true, status: 'Sold' }
        ]);

        console.log('Inserting Middlemen...');
        const middlemen = await Middleman.insertMany([
            { name: 'AgriCorp Traders', company: 'AgriCorp', phone: '1122334455', locationsCovered: ['Andhra Pradesh', 'Telangana'], totalPurchases: 450 },
            { name: 'North India Supplies', company: 'NIS Ltd', phone: '9988776655', locationsCovered: ['Punjab', 'Haryana'], totalPurchases: 890 }
        ]);

        console.log('Inserting Price Predictions...');
        await PricePrediction.insertMany([
            { cropName: 'Cotton', todayPrice: 7000, nextWeekPredictedPrice: 7200, bestSellingTime: 'Next Week' },
            { cropName: 'Wheat', todayPrice: 2200, nextWeekPredictedPrice: 2150, bestSellingTime: 'Today' }
        ]);

        console.log('Inserting Demand Forecasts...');
        await DemandForecast.insertMany([
            { cropName: 'Onion', trend: 'High', isShortage: true, demandScore: 95 },
            { cropName: 'Rice', trend: 'Stable', isShortage: false, demandScore: 60 }
        ]);

        console.log('Inserting Transport Bookings...');
        await TransportBooking.insertMany([
            { farmerId: farmers[0]._id, vehicleType: 'Mini Truck', origin: 'Guntur Farm', destination: 'Vijayawada Market', status: 'Pending', driverPhone: '5551234567' },
            { farmerId: farmers[1]._id, vehicleType: 'Heavy Truck', origin: 'Ludhiana', destination: 'Delhi Mandi', status: 'In Transit', driverPhone: '5559876543' }
        ]);

        console.log('Inserting Warehouses...');
        await Warehouse.insertMany([
            { name: 'Guntur Central Cold Storage', location: 'Guntur', totalCapacity: 5000, usedCapacity: 4200, qualityRating: 'A' },
            { name: 'Ludhiana Grain Silos', location: 'Ludhiana', totalCapacity: 20000, usedCapacity: 15000, qualityRating: 'A+' }
        ]);

        console.log('Inserting Schemes...');
        await Scheme.insertMany([
            { schemeName: 'PM-KISAN', type: 'Grant', description: 'Income support to farmers', eligibility: 'Small and marginal farmers', subsidyAmount: '₹6000/year' },
            { schemeName: 'Crop Insurance Scheme', type: 'Insurance', description: 'Protection against crop failure', eligibility: 'All farmers', subsidyAmount: 'Varies by crop' }
        ]);

        console.log('Inserting Finance Records...');
        await FinanceRecord.insertMany([
            { farmerId: farmers[0]._id, type: 'Expense', amount: 15000, description: 'Fertilizers', date: new Date(), calculatedCreditScore: 720 },
            { farmerId: farmers[1]._id, type: 'Income', amount: 330000, description: 'Wheat Sales', date: new Date(), calculatedCreditScore: 810 }
        ]);

        console.log('Inserting Weather Alerts...');
        await WeatherAlert.insertMany([
            { location: 'Guntur', rainProbability: 80, temperature: 32, alertMessage: 'Heavy rain expected tomorrow. Delay harvesting.' },
            { location: 'Ludhiana', rainProbability: 10, temperature: 38, alertMessage: 'High temperatures. Ensure proper irrigation.' }
        ]);

        console.log('Inserting Chat Messages...');
        await ChatMessage.insertMany([
            { senderId: farmers[0]._id.toString(), receiverId: middlemen[0]._id.toString(), message: 'I have 20 quintals of cotton.', isNegotiation: true },
            { senderId: middlemen[0]._id.toString(), receiverId: farmers[0]._id.toString(), message: 'I will take it at ₹6900/qtl.', isNegotiation: true }
        ]);

        console.log('Inserting Admin Logs...');
        await AdminLog.insertMany([
            { action: 'User Registration', description: 'New farmer registered from AP', severity: 'Info' },
            { action: 'Fraud Detection', description: 'Suspiciously high price listing flagged in Marketplace', severity: 'Warning' }
        ]);

        console.log('Data seeded successfully for all 15 features!');
        process.exit();
    } catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};

seedData();
