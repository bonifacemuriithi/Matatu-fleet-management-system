const express = require('express')
const router = express.Router()
const Vehicle = require('../models/Vehicle')

// 🚍 GET all vehicles
router.get('/', async (req, res) => {
  try {
    const vehicles = await Vehicle.find()
    res.json(vehicles)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// 🚍 POST new vehicle (ADD THIS PART)
router.post('/', async (req, res) => {
  try {
    const vehicle = new Vehicle(req.body)
    const saved = await vehicle.save()
    res.json(saved)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
// DELETE vehicle
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Vehicle.findByIdAndDelete(req.params.id)

    if (!deleted) {
      return res.status(404).json({ error: 'Vehicle not found' })
    }

    res.json({ message: 'Vehicle deleted successfully' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
// UPDATE vehicle
router.put('/:id', async (req, res) => {
  try {
    const updated = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } // returns updated document
    )

    if (!updated) {
      return res.status(404).json({ error: 'Vehicle not found' })
    }

    res.json(updated)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
// GET dashboard stats
router.get('/stats/summary', async (req, res) => {
  try {
    const total = await Vehicle.countDocuments()

    const active = await Vehicle.countDocuments({ status: 'active' })
    const breakdown = await Vehicle.countDocuments({ status: 'breakdown' })
    const offRoad = await Vehicle.countDocuments({ status: 'off-road' })

    res.json({
      total,
      active,
      breakdown,
      offRoad
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  
  }
})

router.get('/stats/summary', async (req, res) => {
  try {
    const total = await Vehicle.countDocuments()
    const active = await Vehicle.countDocuments({ status: 'active' })
    const breakdown = await Vehicle.countDocuments({ status: 'breakdown' })
    const offRoad = await Vehicle.countDocuments({ status: 'off-road' })

    res.json({ total, active, breakdown, offRoad })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})
module.exports = router