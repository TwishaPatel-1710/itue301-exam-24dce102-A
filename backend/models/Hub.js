const mongoose = require('mongoose')

const hubSchema = new mongoose.Schema(
  {
    isOperational: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true, strict: false },
)

module.exports = mongoose.models.Hub || mongoose.model('Hub', hubSchema)