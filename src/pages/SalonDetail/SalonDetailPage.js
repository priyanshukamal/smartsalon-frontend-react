import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SALONS } from '../../data/salons';
import StarRating from '../../components/StarRating/StarRating';
import './SalonDetailPage.css';

export default function SalonDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const salon = SALONS.find((s) => s.id === Number(id));

  if (!salon) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Salon not found</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/salons')}>
          Back to Salons
        </button>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <div className="container">
        {/* Back */}
        <button className="detail-page__back btn btn-outline" onClick={() => navigate('/salons')}>
          ← Back to Salons
        </button>

        <div className="detail-page__layout">
          {/* Left — Visual */}
          <div className="detail-page__visuals">
            <div className="detail-page__hero" style={{ background: salon.gradient }}>
              <span className="detail-page__hero-emoji">{salon.emoji}</span>
            </div>
            <div className="detail-page__photo-row">
              {salon.photos.map((p, i) => (
                <div key={i} className="detail-page__photo">{p}</div>
              ))}
            </div>

            {/* About */}
            <div className="detail-page__about card card-body">
              <h3 className="detail-page__about-title">About</h3>
              <p className="text-muted">{salon.about}</p>
            </div>
          </div>

          {/* Right — Info */}
          <div className="detail-page__info">
            <h1 className="detail-page__name">{salon.name}</h1>

            <div className="detail-page__meta">
              <StarRating rating={salon.rating} size={16} />
              <span className="detail-page__rating-text">{salon.rating} ({salon.reviews} reviews)</span>
            </div>

            <p className="detail-page__area text-muted">📍 {salon.area}</p>

            {/* Live wait */}
            <div className="detail-page__wait-banner">
              <span className="wait-dot wait-dot--low pulse-dot"></span>
              <span>Current Wait: ~{salon.wait} min</span>
            </div>

            {/* Tags */}
            <div className="detail-page__tags">
              {salon.tags.map((t) => (
                <span key={t} className="badge badge-rose">{t}</span>
              ))}
            </div>

            {/* Services */}
            <h3 className="detail-page__services-title">Services & Pricing</h3>
            <div className="detail-page__services">
              {salon.services.map((sv) => (
                <div key={sv.name} className="detail-page__service-item">
                  <span className="detail-page__service-icon">{sv.icon}</span>
                  <div className="detail-page__service-info">
                    <span className="detail-page__service-name">{sv.name}</span>
                    <span className="detail-page__service-meta text-muted">{sv.price} · {sv.duration} min</span>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA */}
            <button
              className="btn btn-primary btn-lg btn-full detail-page__book-btn"
              onClick={() => navigate(`/booking/${salon.id}`)}
            >
              Book an Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
