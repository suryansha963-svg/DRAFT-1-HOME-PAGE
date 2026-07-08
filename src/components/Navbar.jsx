import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        {/* White FROSH logo image — falls back to text */}
        <img
          src="/frosh-logo-white.png"
          alt="FROSH 2025"
          style={{ height: 32, objectFit: 'contain' }}
          onError={e => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'inline'; }}
        />
        <span style={{ display: 'none' }}>FROSH <span style={{ color: '#8b5cf6' }}>2025</span></span>
      </Link>

      <div className="navbar-links">
        <NavLink to="/events">Events</NavLink>
        <NavLink to="/directors">About</NavLink>
        <NavLink to="/schedule">Schedule</NavLink>
        <NavLink to="/map">Map</NavLink>
      </div>

      {/* Register Now → Login page */}
      <Link to="/login">
        <button className="btn-register">Register Now</button>
      </Link>
    </nav>
  );
}
