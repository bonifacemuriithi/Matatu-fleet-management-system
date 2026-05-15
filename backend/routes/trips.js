const express = require('express')
const router = express.Router()
const Trip = require('../models/Trip')

// GET all trips
router.get('/', async (req, res) => {
  try {
    const trips = await Trip.find().sort({ createdAt: -1 })
    res.json(trips)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET trip statistics
router.get('/stats/summary', async (req, res) => {
  try {
    const totalTrips = await Trip.countDocuments()
    const totalRevenue = await Trip.aggregate([
      { $group: { _id: null, total: { $sum: '$fareCollected' } } }
    ])
    const totalPassengers = await Trip.aggregate([
      { $group: { _id: null, total: { $sum: '$passengers' } } }
    ])
    
    res.json({
      totalTrips,
      totalRevenue: totalRevenue[0]?.total || 0,
      totalPassengers: totalPassengers[0]?.total || 0
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST add a new trip
router.post('/', async (req, res) => {
  try {
    const trip = new Trip(req.body)
    await trip.save()
    res.status(201).json(trip)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// PUT update trip
router.put('/:id', async (req, res) => {
  try {
    const trip = await Trip.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(trip)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// DELETE a trip
router.delete('/:id', async (req, res) => {
  try {
    await Trip.findByIdAndDelete(req.params.id)
    res.json({ message: 'Trip deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
