const Parcel = require('../models/Parcel')
const Hub = require('../models/Hub')
const Customer = require('../models/Customer')
const parcelEvents = require('../events/parcelEvents')

const FLOW = [
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
]

async function createParcel(req, res) {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body
  const baseCharge = 50 + (20 * weightKg)
  const charge = serviceType === 'express' ? baseCharge * 1.5 : baseCharge

  try {
    const originHub = await Hub.findById(originHubId)

    if (!originHub || !originHub.isOperational) {
      return res.status(400).json({
        success: false,
        message: 'Origin hub does not exist or is not operational',
      })
    }

    const customer = await Customer.findById(req.user.id).select('email').lean()

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found',
      })
    }

    const parcel = await Parcel.create({
      customerId: req.user.id,
      originHubId,
      destinationCity: destinationCity.trim(),
      weightKg,
      serviceType,
      charge: Math.round(charge),
    })

    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer.email,
    })

    return res.status(201).json({ success: true, parcel })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: 'A parcel with this tracking ID already exists',
      })
    }

    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return res.status(400).json({ success: false, message: error.message })
    }

    console.error('Failed to create parcel:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to create parcel',
    })
  }
}

async function getMyParcels(req, res) {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .sort({ createdAt: -1 })
      .populate('originHubId', 'name city')

    return res.status(200).json({ success: true, parcels })
  } catch (error) {
    console.error('Failed to get customer parcels:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to get parcels',
    })
  }
}

async function cancelParcel(req, res) {
  try {
    const parcel = await Parcel.findById(req.params.id)

    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' })
    }

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not the parcel owner' })
    }

    if (parcel.status !== 'booked') {
      return res.status(400).json({
        success: false,
        message: 'Only booked parcels can be cancelled',
      })
    }

    parcel.status = 'cancelled'
    await parcel.save()

    return res.status(200).json({ success: true, parcel })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid parcel ID' })
    }

    console.error('Failed to cancel parcel:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to cancel parcel',
    })
  }
}

async function updateParcelStatus(req, res) {
  const { status } = req.body || {}

  if (!FLOW.includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid parcel status' })
  }

  try {
    const parcel = await Parcel.findById(req.params.id)

    if (!parcel) {
      return res.status(404).json({ success: false, message: 'Parcel not found' })
    }

    const currentStatusIndex = FLOW.indexOf(parcel.status)

    if (currentStatusIndex === -1 || status !== FLOW[currentStatusIndex + 1]) {
      return res.status(400).json({
        success: false,
        message: 'Parcel status must move to the next step',
      })
    }

    parcel.status = status
    await parcel.save()

    return res.status(200).json({ success: true, parcel })
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ success: false, message: 'Invalid parcel ID' })
    }

    console.error('Failed to update parcel status:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to update parcel status',
    })
  }
}

module.exports = {
  createParcel,
  getMyParcels,
  cancelParcel,
  updateParcelStatus,
}