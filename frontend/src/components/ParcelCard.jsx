import './ParcelCard.css'

const statusColors = {
  booked: 'parcel-card__status--booked',
  'in-transit': 'parcel-card__status--in-transit',
  'out-for-delivery': 'parcel-card__status--out-for-delivery',
  delivered: 'parcel-card__status--delivered',
  cancelled: 'parcel-card__status--cancelled',
}

function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const statusClass =
    statusColors[status] ?? 'parcel-card__status--unknown'

  return (
    <article className="parcel-card">
      <header className="parcel-card__header">
        <div>
          <p className="parcel-card__eyebrow">TRACKING ID</p>
          <h2 className="parcel-card__tracking-id">{trackingId}</h2>
        </div>
        <span className={`parcel-card__status ${statusClass}`}>{status}</span>
      </header>

      <dl className="parcel-card__details">
        <div className="parcel-card__detail">
          <dt>Destination</dt>
          <dd>{destinationCity}</dd>
        </div>
        <div className="parcel-card__detail">
          <dt>Weight</dt>
          <dd>{weightKg} kg</dd>
        </div>
        <div className="parcel-card__detail">
          <dt>Service</dt>
          <dd>
            {serviceType}
            {serviceType === 'express' && (
              <span className="parcel-card__express">EXPRESS</span>
            )}
          </dd>
        </div>
        <div className="parcel-card__detail">
          <dt>Charge</dt>
          <dd>{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <footer className="parcel-card__footer">
          <button
            className="parcel-card__cancel"
            type="button"
            onClick={() => onCancel(trackingId)}
          >
            Cancel parcel
          </button>
        </footer>
      )}
    </article>
  )
}

export default ParcelCard
