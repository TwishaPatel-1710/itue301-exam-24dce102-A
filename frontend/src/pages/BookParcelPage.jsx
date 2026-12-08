import { useState } from 'react'
import './BookParcelPage.css'

function BookParcelPage() {
  const [formData, setFormData] = useState({
    originHub: '',
    destinationCity: '',
    weightKg: '',
    serviceType: 'standard',
  })
  const [submittedData, setSubmittedData] = useState(null)

  const { originHub, destinationCity, serviceType } = formData
  const weightKg = Number(formData.weightKg) || 0
  const baseCharge = 50 + (20 * weightKg)
  const estimate = serviceType === 'express' ? baseCharge * 1.5 : baseCharge
  const roundedEstimate = Math.round(estimate)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmittedData({ ...formData })
  }

  return (
    <main className="book-parcel-page">
      <div className="book-parcel-page__heading">
        <p className="eyebrow">SEND A PARCEL</p>
        <h1>Book a delivery</h1>
        <p>Enter your parcel details to see an estimated charge.</p>
      </div>

      <form className="book-parcel-form" onSubmit={handleSubmit}>
        <label className="book-parcel-form__field">
          <span>Origin hub</span>
          <input
            name="originHub"
            type="text"
            value={originHub}
            onChange={handleChange}
            required
          />
        </label>

        <label className="book-parcel-form__field">
          <span>Destination city</span>
          <input
            name="destinationCity"
            type="text"
            value={destinationCity}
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
            value={serviceType}
            onChange={handleChange}
          >
            <option value="standard">Standard</option>
            <option value="express">Express</option>
          </select>
        </label>

        <p className="book-parcel-form__estimate">
          Estimated charge: <strong>₹{roundedEstimate}</strong>
        </p>

        <button className="button button-primary book-parcel-form__submit" type="submit">
          Review parcel details
        </button>
      </form>

      {submittedData && (
        <section className="booking-review" aria-live="polite">
          <h2>Entered parcel details</h2>
          <dl>
            <div>
              <dt>Origin hub</dt>
              <dd>{submittedData.originHub}</dd>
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
