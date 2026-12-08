import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import ParcelCard from '../components/ParcelCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import './MyParcelsPage.css'

function MyParcelsPage() {
  const [parcels, setParcels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const { token, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    async function loadParcels() {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/v1/parcels/my`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        )

        if (response.status === 401) {
          logout()
          navigate('/', { replace: true })
          return
        }

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`)
        }

        const data = await response.json()
        const loadedParcels = Array.isArray(data)
          ? data
          : data.parcels ?? data.data

        if (!Array.isArray(loadedParcels)) {
          throw new Error('Invalid parcels response')
        }

        setParcels(loadedParcels)
      } catch {
        setError('Unable to load your parcels. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    if (token) {
      loadParcels()
    }
  }, [token, logout, navigate])

  const filteredParcels =
    statusFilter === 'all'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter)

  async function handleCancel(parcelId) {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/v1/parcels/${parcelId}/cancel`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      )

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`)
      }

      const data = await response.json()
      const updatedParcel = data.parcel ?? data.data ?? data

      setParcels((currentParcels) =>
        currentParcels.map((parcel) =>
          parcel._id === parcelId ? updatedParcel : parcel,
        ),
      )
    } catch {
      window.alert('Unable to cancel parcel. Please try again.')
    }
  }

  return (
    <main className="my-parcels-page">
      <p className="eyebrow">YOUR DELIVERIES</p>
      <h1>My Parcels</h1>

      <label className="my-parcels-filter">
        <span>Filter by status</span>
        <select
          value={statusFilter}
          onChange={(event) => setStatusFilter(event.target.value)}
        >
          <option value="all">All</option>
          <option value="booked">booked</option>
          <option value="in-transit">in-transit</option>
          <option value="out-for-delivery">out-for-delivery</option>
          <option value="delivered">delivered</option>
          <option value="cancelled">cancelled</option>
        </select>
      </label>

      {loading ? (
        <p className="my-parcels-message">Loading your parcels...</p>
      ) : error ? (
        <p className="my-parcels-message" role="alert">{error}</p>
      ) : filteredParcels.length > 0 ? (
        <div className="my-parcels-list">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id || parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={() => handleCancel(parcel._id)}
            />
          ))}
        </div>
      ) : (
        <div className="my-parcels-empty">
          <h2>No parcels found</h2>
          <p>
            {statusFilter === 'all'
              ? 'Your booked parcels will appear here.'
              : 'No parcels match this status.'}
          </p>
        </div>
      )}
    </main>
  )
}

export default MyParcelsPage
