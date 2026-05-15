const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const User = require('../models/User')

router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body
    
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' })
    }

    let user = await User.findOne({ username })
    if (user) {
      return res.status(400).json({ message: 'User already exists' })
    }

    user = new User({ username, password })
    await user.save()

    const token = jwt.sign({ userId: user._id, username: user.username }, 'your_secret_key', { expiresIn: '7d' })
    res.status(201).json({ token, username: user.username })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' })
    }

    const user = await User.findOne({ username })
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign({ userId: user._id, username: user.username }, 'your_secret_key', { expiresIn: '7d' })
    res.json({ token, username: user.username })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
