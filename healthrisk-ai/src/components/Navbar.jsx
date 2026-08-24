import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { isAuthenticated, logoutUser } from '../services/api';

function Navbar() {
  const navigate = useNavigate();
  const [loggedIn, setLoggedIn] = useState(isAuthenticated());

  useEffect(() => {
    const handleAuthChange = () => setLoggedIn(isAuthenticated());
    window.addEventListener('healthrisk-auth-change', handleAuthChange);
    return () => window.removeEventListener('healthrisk-auth-change', handleAuthChange);
  }, []);

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          HealthRisk AI
        </Link>

        <nav className="navbar-links">
          <Link to="/">Home</Link>
          {loggedIn && <Link to="/dashboard">Dashboard</Link>}
          {loggedIn && <Link to="/assessment">Assessment</Link>}
          {loggedIn && <Link to="/history">History</Link>}
          {loggedIn && <Link to="/profile">Profile</Link>}

          {!loggedIn ? (
            <>
              <Link to="/login" className="btn btn-outline">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary">
                Register
              </Link>
            </>
          ) : (
            <button type="button" className="btn btn-outline" onClick={handleLogout}>
              Logout
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
