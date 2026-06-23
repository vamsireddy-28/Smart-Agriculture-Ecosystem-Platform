const mongoose = require('mongoose');
const schema = new mongoose.Schema({
  farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Farmer' },
  vehicleType: String, origin: String, destination: String, status: String, driverPhone: String
}, { timestamps: true });
module.exports = mongoose.model('TransportBooking', schema);