import React, { useState } from 'react';
import { DASHBOARD_BOOKINGS } from '../../data/salons';
import './DashboardPage.css';

const STATS = [
  { icon: '📅', value: '24', label: "Today's Bookings", color: '#dbeafe', tc: '#1d4ed8' },
  { icon: '⭐', value: '4.8', label: 'Avg Rating', color: '#fef9c3', tc: '#a16207' },
  { icon: '💰', value: '₹12,500', label: "Today's Revenue", color: '#f3e8ff', tc: '#7e22ce' },
  { icon: '👥', value: '186', label: 'Total Customers', color: '#dcfce7', tc: '#15803d' },
];

export default function DashboardPage() {
  const [bookings, setBookings] = useState(DASHBOARD_BOOKINGS);
  const [waitTime, setWaitTime] = useState(20);
  const [savedWait, setSavedWait] = useState(20);
  const [saveMsg, setSaveMsg] = useState('');
  const [activeTab, setActiveTab] = useState('bookings');

  const updateStatus = (index, status) => {
    setBookings((prev) =>
      prev.map((b, i) => (i === index ? { ...b, status } : b))
    );
  };

  const removeBooking = (index) => {
    setBookings((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveWait = () => {
    setSavedWait(waitTime);
    setSaveMsg('Updated!');
    setTimeout(() => setSaveMsg(''), 2000);
  };

  return (
    <div className="dashboard">
      <div className="container">
        {/* Header */}
        <div className="dashboard__header">
          <div>
            <h1 className="dashboard__title">Salon Owner Dashboard</h1>
            <p className="text-muted">Manage your bookings, wait times, and services</p>
          </div>
          <div className="dashboard__wait-live">
            <span className="wait-dot wait-dot--mid pulse-dot"></span>
            <span>Live wait: <strong>{savedWait} min</strong></span>
          </div>
        </div>

        {/* Stats */}
        <div className="dashboard__stats">
          {STATS.map((s) => (
            <div key={s.label} className="dashboard__stat-card card card-body" style={{ '--stat-color': s.color, '--stat-tc': s.tc }}>
              <div className="dashboard__stat-icon">{s.icon}</div>
              <div className="dashboard__stat-value">{s.value}</div>
              <div className="dashboard__stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="dashboard__tabs">
          {[['bookings', '📋 Bookings'], ['settings', '⚙️ Settings']].map(([tab, label]) => (
            <button
              key={tab}
              className={`dashboard__tab ${activeTab === tab ? 'dashboard__tab--active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Bookings Tab */}
        {activeTab === 'bookings' && (
          <div className="dashboard__bookings card card-body">
            <div className="dashboard__bookings-header">
              <h2 className="dashboard__section-title">Upcoming Bookings</h2>
              <span className="badge badge-rose">{bookings.length} total</span>
            </div>

            {bookings.length === 0 ? (
              <div className="dashboard__empty">
                <div style={{ fontSize: 40, marginBottom: 12 }}>🎉</div>
                <p>All bookings handled for today!</p>
              </div>
            ) : (
              <div className="dashboard__booking-list">
                {bookings.map((b, i) => (
                  <div key={i} className={`dashboard__booking-item dashboard__booking-item--${b.status}`}>
                    <div className="dashboard__booking-avatar">{b.avatar}</div>
                    <div className="dashboard__booking-info">
                      <span className="dashboard__booking-name">{b.name}</span>
                      <span className="text-muted dashboard__booking-meta">{b.service} · {b.time}</span>
                    </div>
                    <span className={`badge ${b.status === 'confirmed' ? 'badge-green' : 'badge-amber'}`}>
                      {b.status}
                    </span>
                    <div className="dashboard__booking-actions">
                      {b.status !== 'confirmed' && (
                        <button className="btn dashboard__btn-confirm" onClick={() => updateStatus(i, 'confirmed')}>
                          ✓ Confirm
                        </button>
                      )}
                      <button className="btn dashboard__btn-cancel" onClick={() => removeBooking(i)}>
                        ✕ Cancel
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="dashboard__settings">
            <div className="card card-body dashboard__settings-card">
              <h3 className="dashboard__section-title">Update Wait Time</h3>
              <p className="text-muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Set the current estimated wait time shown to customers.
              </p>
              <div className="dashboard__wait-control">
                <input
                  type="number"
                  className="form-control dashboard__wait-input"
                  value={waitTime}
                  min={0}
                  max={120}
                  onChange={(e) => setWaitTime(Number(e.target.value))}
                />
                <span className="text-muted">minutes</span>
                <button className="btn btn-primary" onClick={handleSaveWait}>Update</button>
                {saveMsg && <span className="dashboard__save-msg">{saveMsg}</span>}
              </div>
            </div>

            <div className="card card-body dashboard__settings-card">
              <h3 className="dashboard__section-title">Manage Services</h3>
              <p className="text-muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Add, edit, or remove services offered at your salon.
              </p>
              <button className="btn btn-primary">+ Add New Service</button>
            </div>

            <div className="card card-body dashboard__settings-card">
              <h3 className="dashboard__section-title">Business Hours</h3>
              <p className="text-muted" style={{ marginBottom: 16, fontSize: 14 }}>
                Configure your opening hours and holidays.
              </p>
              <button className="btn btn-outline">Edit Hours</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
