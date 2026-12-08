require('dotenv').config()

const mongoose = require('mongoose')
const app = require('./app')
const PORT = Number(process.env.PORT) || 5000

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    require('./listeners/notificationListener')
    console.log('MongoDB connected')
    app.listen(PORT, () => {
      console.log(`SwiftParcel API listening on port ${PORT}`)
    })
  } catch (error) {
    console.error('Failed to start SwiftParcel API:', error)
    process.exit(1)
  }
}

startServer()