const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    phone: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    location: {
        state: { type: String, required: true },
        district: { type: String, required: true },
        village: { type: String }
    },
    landDetails: {
        areaInAcres: { type: Number, required: true },
        soilType: { type: String }
    }
}, { timestamps: true });

const Farmer = mongoose.model('Farmer', farmerSchema);

module.exports = Farmer;
