import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <nav className="navbar">
      <div style={{ fontWeight: '800', fontSize: '1.5rem', letterSpacing: '-0.5px' }}>
        ✨ GestureVibe
      </div>
      {!isAuthPage && (
        <div className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link to="/tutorial">Tutorial</Link>
          <Link to="/analytics">Analytics</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/login" className="btn" style={{ padding: '0.5rem 1.2rem', marginLeft: '1rem' }}>Logout</Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
