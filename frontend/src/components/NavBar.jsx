import { Link } from 'react-router-dom'

function NavBar() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="SwiftParcel home">
        <span className="brand-mark" aria-hidden="true">S</span>
        SwiftParcel
      </Link>
      <nav aria-label="Main navigation">
        <Link to="/">Login</Link>
        <Link to="/book">Book Parcel</Link>
        <Link to="/my-parcels">My Parcels</Link>
        <Link to="/agent">Agent Panel</Link>
      </nav>
    </header>
  )
}

export default NavBar
