const Hub = require('../models/Hub')

async function getHubs(req, res) {
  try {
    const hubs = await Hub.find()
    return res.status(200).json(hubs)
  } catch (error) {
    console.error('Failed to get hubs:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to get hubs',
    })
  }
}

async function toggleHubOperational(req, res) {
  try {
    const hub = await Hub.findById(req.params.id)

    if (!hub) {
      return res.status(404).json({ success: false, message: 'Hub not found' })
    }

    hub.isOperational = !hub.isOperational
    await hub.save()

    return res.status(200).json(hub)
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(404).json({ success: false, message: 'Hub not found' })
    }

    console.error('Failed to update hub:', error)
    return res.status(500).json({
      success: false,
      message: 'Unable to update hub',
    })
  }
}

module.exports = { getHubs, toggleHubOperational }