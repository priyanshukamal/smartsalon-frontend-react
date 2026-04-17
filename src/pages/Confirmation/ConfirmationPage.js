import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../../hooks/useBooking';
import './ConfirmationPage.css';

export default function ConfirmationPage() {
  const navigate = useNavigate();
  const { confirmation, clearConfirmation } = useBooking();

  if (!confirmation) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>No booking found</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/salons')}>
          Browse Salons
        </button>
      </div>
    );
  }

  const formatDate = (d) =>
    new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
    });

  const rows = [
    ['Salon', confirmation.salon],
    ['Service', confirmation.service],
    ['Date', formatDate(confirmation.date)],
    ['Time', confirmation.time],
    ['Booking ID', confirmation.id],
  ];

  return (
    <div className="confirm-page">
      <div className="container confirm-page__container">
        <div className="confirm-page__card card card-body">
          {/* Icon */}
          <div className="confirm-page__icon">✅</div>

          <h1 className="confirm-page__title">Booking Confirmed!</h1>
          <p className="text-muted confirm-page__sub">
            Your appointment is all set. A confirmation SMS has been sent to your phone.
          </p>

          {/* Details */}
          <div className="confirm-page__details">
            {rows.map(([label, value]) => (
              <div key={label} className="confirm-page__row">
                <span className="confirm-page__label">{label}</span>
                <span className={`confirm-page__value ${label === 'Booking ID' ? 'confirm-page__value--id' : ''}`}>
                  {value}
                </span>
              </div>
            ))}
          </div>

          {/* Note */}
          {confirmation.note && (
            <div className="confirm-page__note">
              <span className="confirm-page__note-label">Your note:</span>
              <span className="text-muted">{confirmation.note}</span>
            </div>
          )}

          {/* SMS banner */}
          <div className="confirm-page__sms">
            <span style={{ fontSize: 22 }}>📱</span>
            <span>SMS sent to your registered mobile number</span>
          </div>

          {/* Actions */}
          <div className="confirm-page__actions">
            <button
              className="btn btn-primary btn-lg"
              onClick={() => { clearConfirmation(); navigate('/salons'); }}
            >
              Book Another Appointment
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/')}>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
