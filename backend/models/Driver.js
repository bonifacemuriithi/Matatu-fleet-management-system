const mongoose = require('mongoose')

const driverSchema = new mongoose.Schema({
  name: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  licenseNumber: { type: String, required: true, unique: true },
  licenseExpiry: { type: Date, required: true },
  assignedVehicle: { type: String, default: 'Unassigned' },
  status: { 
    type: String, 
    enum: ['active', 'suspended', 'inactive'], 
    default: 'active' 
  }
}, { timestamps: true })

module.exports = mongoose.model('Driver', driverSchema)