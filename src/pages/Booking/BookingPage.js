import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { SALONS, TIMES } from '../../data/salons';
import { useBooking } from '../../hooks/useBooking';
import './BookingPage.css';

export default function BookingPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { saveConfirmation } = useBooking();
  const salon = SALONS.find((s) => s.id === Number(id));

  const today = new Date().toISOString().split('T')[0];
  const [selectedService, setSelectedService] = useState(null);
  const [date, setDate] = useState(today);
  const [time, setTime] = useState(TIMES[2]);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!salon) {
    return (
      <div className="container" style={{ padding: '80px 20px', textAlign: 'center' }}>
        <h2>Salon not found</h2>
        <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/salons')}>Back</button>
      </div>
    );
  }

  const handleConfirm = () => {
    if (!selectedService) { setSubmitted(true); return; }
    saveConfirmation({
      salon: salon.name,
      service: selectedService.name,
      date,
      time,
      note,
    });
    navigate('/confirmation');
  };

  const formatDate = (d) =>
    new Date(d + 'T00:00:00').toLocaleDateString('en-IN', {
      day: 'numeric', month: 'long', year: 'numeric',
    });

  return (
    <div className="booking-page">
      <div className="container booking-page__container">
        {/* Back */}
        <button className="btn btn-outline booking-page__back" onClick={() => navigate(`/salons/${salon.id}`)}>
          ← Back to Details
        </button>

        <div className="booking-page__layout">
          {/* Form */}
          <div className="booking-page__form card card-body">
            <h1 className="booking-page__title">Book Your Slot</h1>
            <p className="text-muted booking-page__salon-name">{salon.name}</p>

            {/* Services */}
            <div className="form-group">
              <label className="form-label">Select Service {submitted && !selectedService && <span className="error-text">— required</span>}</label>
              <div className="booking-page__services">
                {salon.services.map((sv) => (
                  <button
                    key={sv.name}
                    className={`booking-page__service-btn ${selectedService?.name === sv.name ? 'active' : ''}`}
                    onClick={() => setSelectedService(sv)}
                  >
                    <span className="booking-page__service-icon">{sv.icon}</span>
                    <span className="booking-page__service-name">{sv.name}</span>
                    <span className="booking-page__service-price">{sv.price}</span>
                    <span className="booking-page__service-dur">{sv.duration} min</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date + Time */}
            <div className="booking-page__datetime">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-control"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Time</label>
                <select className="form-control" value={time} onChange={(e) => setTime(e.target.value)}>
                  {TIMES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
            </div>

            {/* Note */}
            <div className="form-group">
              <label className="form-label">Special Note (optional)</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Any preferences or requests for the stylist…"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                style={{ resize: 'vertical' }}
              />
            </div>

            <button
              className="btn btn-primary btn-lg btn-full"
              onClick={handleConfirm}
            >
              Confirm Booking
            </button>
          </div>

          {/* Summary Sidebar */}
          <div className="booking-page__sidebar">
            <div className="card card-body booking-page__summary">
              <h3 className="booking-page__summary-title">Booking Summary</h3>

              <div className="booking-page__summary-salon">
                <div className="booking-page__summary-thumb" style={{ background: salon.gradient }}>
                  {salon.emoji}
                </div>
                <div>
                  <p className="booking-page__summary-salon-name">{salon.name}</p>
                  <p className="text-muted" style={{ fontSize: 13 }}>📍 {salon.area}</p>
                </div>
              </div>

              <div className="booking-page__summary-rows">
                <div className="booking-page__summary-row">
                  <span className="text-muted">Service</span>
                  <span>{selectedService ? selectedService.name : '—'}</span>
                </div>
                <div className="booking-page__summary-row">
                  <span className="text-muted">Price</span>
                  <span>{selectedService ? selectedService.price : '—'}</span>
                </div>
                <div className="booking-page__summary-row">
                  <span className="text-muted">Duration</span>
                  <span>{selectedService ? `${selectedService.duration} min` : '—'}</span>
                </div>
                <div className="booking-page__summary-row">
                  <span className="text-muted">Date</span>
                  <span>{formatDate(date)}</span>
                </div>
                <div className="booking-page__summary-row">
                  <span className="text-muted">Time</span>
                  <span>{time}</span>
                </div>
              </div>

              <div className="booking-page__wait-info">
                <span className="wait-dot wait-dot--low pulse-dot"></span>
                <span style={{ fontSize: 13, color: 'var(--green)', fontWeight: 600 }}>
                  Current wait ~{salon.wait} min
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
