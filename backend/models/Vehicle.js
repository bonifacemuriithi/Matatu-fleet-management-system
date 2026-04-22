const mongoose = require('mongoose')

const vehicleSchema = new mongoose.Schema({
  plateNumber: { type: String, required: true, unique: true },
  route: { type: String, required: true },
  capacity: { type: Number, default: 14 },
  driver: { type: String, default: 'Unassigned' },
  status: { 
    type: String, 
    enum: ['active', 'breakdown', 'off-road'], 
    default: 'active' 
  },
}, { timestamps: true })

module.exports = mongoose.model('Vehicle', vehicleSchema)