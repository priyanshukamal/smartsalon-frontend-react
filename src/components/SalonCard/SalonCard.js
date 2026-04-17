import React from 'react';
import { useNavigate } from 'react-router-dom';
import StarRating from '../StarRating/StarRating';
import WaitBadge from '../WaitBadge/WaitBadge';
import './SalonCard.css';

export default function SalonCard({ salon }) {
  const navigate = useNavigate();

  return (
    <div className="salon-card card fade-up">
      {/* Thumbnail */}
      <div className="salon-card__thumb" style={{ background: salon.gradient }}>
        <span className="salon-card__emoji">{salon.emoji}</span>
        <WaitBadge wait={salon.wait} />
      </div>

      {/* Body */}
      <div className="salon-card__body card-body">
        <h3 className="salon-card__name">{salon.name}</h3>
        <p className="salon-card__area">📍 {salon.area}</p>

        <div className="salon-card__rating">
          <StarRating rating={salon.rating} />
          <span className="salon-card__reviews">{salon.rating} ({salon.reviews} reviews)</span>
        </div>

        <div className="salon-card__tags">
          {salon.tags.map((tag) => (
            <span key={tag} className="salon-card__tag">{tag}</span>
          ))}
        </div>

        <div className="salon-card__wait">
          <span className={`wait-dot pulse-dot wait-dot--${salon.wait < 20 ? 'low' : salon.wait > 40 ? 'high' : 'mid'}`}></span>
          <span>Wait: ~{salon.wait} min</span>
        </div>

        <div className="salon-card__actions">
          <button className="btn btn-secondary" onClick={() => navigate(`/salons/${salon.id}`)}>
            Details
          </button>
          <button className="btn btn-primary" onClick={() => navigate(`/booking/${salon.id}`)}>
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}
