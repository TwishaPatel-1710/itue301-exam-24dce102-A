import './MyParcelsPage.css'

function MyParcelsPage() {
  return (
    <main className="my-parcels-page">
      <p className="eyebrow">YOUR DELIVERIES</p>
      <h1>My Parcels</h1>
      <div className="my-parcels-empty">
        <h2>No parcels yet</h2>
        <p>Your booked parcels will appear here.</p>
      </div>
    </main>
  )
}

export default MyParcelsPage
