function validateParcel(req, res, next) {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body || {}

  if (typeof originHubId !== 'string' || originHubId.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Origin hub is required',
    })
  }

  if (typeof destinationCity !== 'string' || destinationCity.trim() === '') {
    return res.status(400).json({
      success: false,
      message: 'Destination city is required',
    })
  }

  if (typeof weightKg !== 'number' || !Number.isFinite(weightKg)) {
    return res.status(400).json({ success: false, message: 'Weight must be a number' })
  }

  if (weightKg <= 0) {
    return res.status(400).json({
      success: false,
      message: 'Weight must be greater than zero',
    })
  }

  if (!['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({ success: false, message: 'Invalid service type' })
  }

  return next()
}

module.exports = validateParcel