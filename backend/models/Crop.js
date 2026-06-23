const mongoose = require('mongoose');

const cropSchema = new mongoose.Schema({
    farmerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Farmer',
        required: true
    },
    cropName: {
        type: String,
        required: true,
        trim: true
    },
    season: {
        type: String,
        enum: ['Kharif', 'Rabi', 'Zaid', 'Year-round'],
        required: true
    },
    areaPlanted: {
        type: Number, // In acres
        required: true
    },
    expectedYield: {
        type: Number // In quintals or kg
    },
    status: {
        type: String,
        enum: ['Growing', 'Harvested', 'Sold'],
        default: 'Growing'
    }
}, { timestamps: true });

const Crop = mongoose.model('Crop', cropSchema);

module.exports = Crop;
