const parcelEvents = require('../events/parcelEvents')

parcelEvents.on('parcel-booked', async (event) => {
  let trackingId = 'unknown'

  try {
    trackingId = event.trackingId
    console.log(`[NOTIFY] start ${new Date().toISOString()} trackingId=${trackingId}`)
    await new Promise((resolve) => setTimeout(resolve, 2000))
    console.log(`[NOTIFY] done ${new Date().toISOString()} trackingId=${trackingId}`)
  } catch (error) {
    console.error(`[NOTIFY] error ${new Date().toISOString()} trackingId=${trackingId}`, error)
  }
})