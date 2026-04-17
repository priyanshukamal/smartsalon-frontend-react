import React from 'react';
import { useNavigate } from 'react-router-dom';
import Carousel from '../../components/Carousel/Carousel';
import './HomePage.css';

const FEATURES = [
  { icon: '⏱️', title: 'Real-time Wait', desc: 'See live queue times before you step out the door.' },
  { icon: '📱', title: 'Instant SMS', desc: 'Confirmation sent straight to your phone the moment you book.' },
  { icon: '⭐', title: 'Verified Reviews', desc: 'Honest ratings from real customers, not bots.' },
  { icon: '🔒', title: 'Secure Booking', desc: 'Your personal data stays safe and fully private.' },
];

const STEPS = [
  { step: '01', title: 'Browse Salons', desc: 'Filter by location, service type, rating, or wait time.' },
  { step: '02', title: 'Pick a Slot', desc: 'Choose your date, time, and preferred service.' },
  { step: '03', title: 'Confirm & Go', desc: 'Get an SMS confirmation and walk in stress-free.' },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Carousel */}
      <Carousel />

      {/* Features */}
      <section className="section">
        <div className="container">
          <div className="home-page__section-head text-center">
            <h2 className="home-page__section-title">Why Smart Salon?</h2>
            <p className="text-muted">Everything you need, nothing you don't</p>
          </div>
          <div className="home-page__features">
            {FEATURES.map((f) => (
              <div key={f.title} className="home-page__feature-card card">
                <div className="home-page__feature-icon">{f.icon}</div>
                <h3 className="home-page__feature-title">{f.title}</h3>
                <p className="home-page__feature-desc text-muted">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section home-page__steps-section">
        <div className="container">
          <div className="home-page__section-head text-center">
            <h2 className="home-page__section-title">How It Works</h2>
            <p className="text-muted">Three simple steps to your perfect appointment</p>
          </div>
          <div className="home-page__steps">
            {STEPS.map((s, i) => (
              <div key={s.step} className="home-page__step">
                <div className="home-page__step-number">{s.step}</div>
                <h3 className="home-page__step-title">{s.title}</h3>
                <p className="home-page__step-desc text-muted">{s.desc}</p>
                {i < STEPS.length - 1 && <div className="home-page__step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section">
        <div className="container">
          <div className="home-page__stats">
            {[['500+', 'Salons Listed'], ['12K+', 'Happy Customers'], ['4.8★', 'Average Rating'], ['2 min', 'Avg Booking Time']].map(([val, label]) => (
              <div key={label} className="home-page__stat">
                <span className="home-page__stat-val">{val}</span>
                <span className="home-page__stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <div className="home-page__cta">
            <h2 className="home-page__cta-title">Ready to look your best?</h2>
            <p className="home-page__cta-sub">Join thousands who've skipped the queue</p>
            <div className="home-page__cta-actions">
              <button className="btn btn-lg home-page__cta-btn-white" onClick={() => navigate('/salons')}>
                Browse Salons
              </button>
              <button className="btn btn-lg home-page__cta-btn-outline" onClick={() => navigate('/login')}>
                Create Account
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
