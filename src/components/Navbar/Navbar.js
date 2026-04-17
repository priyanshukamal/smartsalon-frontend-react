import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">💇‍♀️</span>
          <span className="navbar__logo-text">Smart Salon</span>
        </Link>

        {/* Desktop Links */}
        <div className="navbar__links hide-mobile">
          {[['/', 'Home'], ['/salons', 'Salons'], ['/dashboard', 'Dashboard']].map(([path, label]) => (
            <Link
              key={path}
              to={path}
              className={`navbar__link ${isActive(path) ? 'navbar__link--active' : ''}`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Auth */}
        <div className="navbar__auth hide-mobile">
          {user ? (
            <div className="navbar__user">
              <span className="navbar__user-info">
                {user.type === 'salon' ? '🏪' : '👤'} {user.email}
              </span>
              <button className="btn btn-secondary" onClick={logout}>Logout</button>
            </div>
          ) : (
            <button className="btn btn-primary" onClick={() => navigate('/login')}>
              Login
            </button>
          )}
        </div>

        {/* Hamburger */}
        <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger-line ${menuOpen ? 'open' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          {[['/', 'Home'], ['/salons', 'Salons'], ['/dashboard', 'Dashboard']].map(([path, label]) => (
            <Link key={path} to={path} className={`navbar__mobile-link ${isActive(path) ? 'active' : ''}`}>
              {label}
            </Link>
          ))}
          {user ? (
            <button className="btn btn-secondary btn-full" onClick={logout}>Logout</button>
          ) : (
            <button className="btn btn-primary btn-full" onClick={() => navigate('/login')}>Login</button>
          )}
        </div>
      )}
    </nav>
  );
}
