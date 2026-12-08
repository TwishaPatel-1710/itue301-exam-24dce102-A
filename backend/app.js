const cors = require('cors')
const express = require('express')
const authRoutes = require('./routes/authRoutes')
const hubRoutes = require('./routes/hubRoutes')
const parcelRoutes = require('./routes/parcelRoutes')
const requestLogger = require('./middleware/requestLogger')

const app = express()

app.use(requestLogger)
app.use(express.json())
app.use(cors())
app.use('/api/v1/auth', authRoutes)
app.use('/api/v1/hubs', hubRoutes)
app.use('/api/v1/parcels', parcelRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'SwiftParcel API is running' })
})

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  })
})

app.use((error, req, res, next) => {
  const statusCode = error.statusCode || error.status || 500

  if (statusCode >= 500) {
    console.error('Request failed:', error)
  }

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 ? 'Internal server error' : error.message || 'Request failed',
  })
})

module.exports = app
