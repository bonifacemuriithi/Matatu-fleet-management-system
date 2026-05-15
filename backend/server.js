const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Import routes
const vehicleRoutes = require('./routes/vehicles')
app.use('/api/vehicles', vehicleRoutes)

const driverRoutes = require('./routes/drivers')
app.use('/api/drivers', driverRoutes)

const tripRoutes = require('./routes/trips')
app.use('/api/trips', tripRoutes)

const authRoutes = require('./routes/auth')
app.use('/api/auth', authRoutes)

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Matatu Fleet API is running!' })
})

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB Atlas!')
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`)
    })
  })
  .catch((error) => {
    console.log('Connection failed:', error.message)
  })