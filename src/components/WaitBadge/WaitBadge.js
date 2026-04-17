import React from 'react';
import './WaitBadge.css';

export default function WaitBadge({ wait }) {
  const level = wait < 20 ? 'low' : wait > 40 ? 'high' : 'mid';
  const labels = { low: 'Low Wait', mid: 'Moderate', high: 'Busy' };
  return (
    <span className={`wait-badge wait-badge--${level}`}>{labels[level]}</span>
  );
}
