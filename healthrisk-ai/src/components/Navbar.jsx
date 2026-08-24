import { Link } from 'react-router-dom';

// Simple navbar shown on every page.
// In a beginner project we keep this static (no dynamic "logged in" logic yet).
function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          HealthRisk AI
        </Link>

        <nav className="navbar-links">
          <Link to="/">Home</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/assessment">Assessment</Link>
          <Link to="/history">History</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login" className="btn btn-outline">
            Login
          </Link>
          <Link to="/register" className="btn btn-primary">
            Register
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
