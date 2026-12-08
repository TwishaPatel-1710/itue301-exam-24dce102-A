import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import './BookParcelPage.css'

function BookParcelPage() {
  const [hubs, setHubs] = useState([])
  const [hubsLoading, setHubsLoading] = useState(true)
  const [hubError, setHubError] = useState('')
  const [formData, setFormData] = useState({
    originHubId: '',
    destinationCity: '',
    weightKg: '',
    serviceType: 'standard',
  })
  const [submittedData, setSubmittedData] = useState(null)
  const [trackingId, setTrackingId] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const { token } = useAuth()

  useEffect(() => {
    async function loadHubs() {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/api/v1/hubs`)
        const data = await response.json()

        if (!response.ok) {
          setHubError(data.message || 'Unable to load hubs. Please try again.')
          return
        }

        if (!Array.isArray(data)) {
          setHubError('Unable to load hubs. Please try again.')
          return
        }

        setHubs(data.filter((hub) => hub.isOperational))
      } catch {
        setHubError('Unable to load hubs. Please try again.')
      } finally {
        setHubsLoading(false)
      }
    }

    loadHubs()
  }, [])

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError('')
    setTrackingId('')
    setSubmittedData(null)

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/parcels`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            originHubId: formData.originHubId,
            destinationCity: formData.destinationCity,
            weightKg: Number(formData.weightKg),
            serviceType: formData.serviceType,
          }),
        },
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message || 'Unable to book your parcel. Please try again.')
        return
      }

      const bookedParcel = data.parcel ?? data.data ?? data

      if (!bookedParcel.trackingId) {
        throw new Error('Tracking ID was not returned')
      }

      setTrackingId(bookedParcel.trackingId)
      setSubmittedData({ ...formData })
    } catch {
      setError('Unable to book your parcel. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="book-parcel-page">
      <div className="book-parcel-page__heading">
        <p className="eyebrow">SEND A PARCEL</p>
        <h1>Book a delivery</h1>
        <p>Enter your parcel details to book a delivery.</p>
      </div>

      <form className="book-parcel-form" onSubmit={handleSubmit}>
        <label className="book-parcel-form__field">
          <span>Origin hub</span>
          <select
            name="originHubId"
            value={formData.originHubId}
            onChange={handleChange}
            required
          >
            <option value="">
              {hubsLoading ? 'Loading hubs...' : 'Select an origin hub'}
            </option>
            {hubs.map((hub) => (
              <option key={hub._id} value={hub._id}>
                {hub.name} - {hub.city}
              </option>
            ))}
          </select>
        </label>

        <label className="book-parcel-form__field">
          <span>Destination city</span>
          <input
            name="destinationCity"
            type="text"
            value={formData.destinationCity}
            onChange={handleChange}
            required
          />
        </label>

        <label className="book-parcel-form__field">
          <span>Weight in kg</span>
          <input
            name="weightKg"
            type="number"
            min="0.01"
            step="0.01"
            value={formData.weightKg}
            onChange={handleChange}
            required
          />
        </label>

        <label className="book-parcel-form__field">
          <span>Service type</span>
          <select
            name="serviceType"
            value={formData.serviceType}
            onChange={handleChange}
          >
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </label>

        <button
          className="button button-primary book-parcel-form__submit"
          type="submit"
          disabled={loading || hubsLoading || hubs.length === 0}
        >
          {loading ? 'Booking...' : 'Book parcel'}
        </button>
      </form>

      {hubError && <p className="book-parcel-error" role="alert">{hubError}</p>}
      {error && <p className="book-parcel-error" role="alert">{error}</p>}

      {submittedData && (
        <section className="booking-review" aria-live="polite">
          <h2>Parcel booked successfully</h2>
          <p>
            Tracking ID: <strong>{trackingId}</strong>
          </p>
          <dl>
            <div>
              <dt>Origin hub</dt>
              <dd>{submittedData.originHubId}</dd>
            </div>
            <div>
              <dt>Destination city</dt>
              <dd>{submittedData.destinationCity}</dd>
            </div>
            <div>
              <dt>Weight</dt>
              <dd>{submittedData.weightKg} kg</dd>
            </div>
            <div>
              <dt>Service type</dt>
              <dd>{submittedData.serviceType}</dd>
            </div>
          </dl>
        </section>
      )}
    </main>
  )
}

export default BookParcelPage
