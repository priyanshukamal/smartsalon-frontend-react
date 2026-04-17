import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">💇‍♀️ Smart Salon</span>
          <p className="footer__tagline">Book your slot, skip the queue, save time.</p>
        </div>
        <div className="footer__links">
          <Link to="/">Home</Link>
          <Link to="/salons">Salons</Link>
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/login">Login</Link>
        </div>
        <p className="footer__copy">© 2025 Smart Salon Scheduler · Made with ❤️ in India</p>
      </div>
    </footer>
  );
}
