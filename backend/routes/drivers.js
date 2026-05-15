const express = require('express')
const router = express.Router()
const Driver = require('../models/Driver')

router.get('/', async (req, res) => {
  try {
    const drivers = await Driver.find()
    res.json(drivers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const driver = new Driver(req.body)
    await driver.save()
    res.status(201).json(driver)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.put('/:id', async (req, res) => {
  try {
    const driver = await Driver.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(driver)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    await Driver.findByIdAndDelete(req.params.id)
    res.json({ message: 'Driver deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
