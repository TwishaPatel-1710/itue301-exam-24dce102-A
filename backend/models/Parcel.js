const crypto = require('crypto')
const mongoose = require('mongoose')

const parcelSchema = new mongoose.Schema(
  {
    trackingId: {
      type: String,
      unique: true,
      required: true,
      default: () => `SP${crypto.randomBytes(6).toString('hex').toUpperCase()}`,
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Customer',
      required: true,
      index: true,
    },
    originHubId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hub',
      required: true,
    },
    destinationCity: {
      type: String,
      required: true,
      trim: true,
    },
    weightKg: {
      type: Number,
      required: true,
    },
    serviceType: {
      type: String,
      enum: ['standard', 'express'],
      required: true,
    },
    status: {
      type: String,
      enum: ['booked', 'in-transit', 'out-for-delivery', 'delivered', 'cancelled'],
      default: 'booked',
    },
    charge: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true },
)

module.exports =
  mongoose.models.Parcel || mongoose.model('Parcel', parcelSchema)