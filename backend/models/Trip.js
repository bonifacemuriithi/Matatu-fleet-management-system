const mongoose = require('mongoose')

const tripSchema = new mongoose.Schema({
  vehiclePlate: { type: String, required: true },
  driverName: { type: String, required: true },
  route: { type: String, required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  passengers: { type: Number, required: true },
  fareCollected: { type: Number, required: true },
  notes: { type: String, default: '' }
}, { timestamps: true })

module.exports = mongoose.model('Trip', tripSchema)
