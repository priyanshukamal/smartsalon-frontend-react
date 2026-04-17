import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './Carousel.css';

const SLIDES = [
  {
    title: 'Premium Salon Experience',
    sub: 'Book your appointment with the best stylists in town',
    btn: 'Book Now',
    color1: '#e11d48',
    color2: '#a855f7',
  },
  {
    title: 'Expert Stylists',
    sub: 'Our professionals will make you look your best',
    btn: 'Find a Stylist',
    color1: '#0ea5e9',
    color2: '#14b8a6',
  },
  {
    title: 'Relaxing Environment',
    sub: 'Enjoy a premium experience in luxurious spaces',
    btn: 'Explore Salons',
    color1: '#f59e0b',
    color2: '#ef4444',
  },
];

export default function Carousel() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const navigate = useNavigate();

  const goTo = (i) => {
    clearInterval(timerRef.current);
    setCurrent(i);
    timerRef.current = setInterval(() => setCurrent((s) => (s + 1) % SLIDES.length), 5000);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((s) => (s + 1) % SLIDES.length), 5000);
    return () => clearInterval(timerRef.current);
  }, []);

  const slide = SLIDES[current];

  return (
    <div className="carousel" style={{ background: `linear-gradient(135deg, ${slide.color1}cc, #18181bdd)` }}>
      <div className="carousel__overlay" />

      {SLIDES.map((sl, i) => (
        <div key={i} className={`carousel__slide ${i === current ? 'carousel__slide--active' : ''}`}
          style={{ background: `linear-gradient(135deg, ${sl.color1}bb, #18181bcc)` }}>
          <div className="carousel__content">
            <h1 className="carousel__title">{sl.title}</h1>
            <p className="carousel__sub">{sl.sub}</p>
            <button className="btn btn-lg carousel__btn" onClick={() => navigate('/salons')}
              style={{ background: sl.color1 }}>
              {sl.btn}
            </button>
          </div>
        </div>
      ))}

      {/* Prev / Next */}
      <button className="carousel__ctrl carousel__ctrl--prev" onClick={() => goTo((current - 1 + SLIDES.length) % SLIDES.length)}>‹</button>
      <button className="carousel__ctrl carousel__ctrl--next" onClick={() => goTo((current + 1) % SLIDES.length)}>›</button>

      {/* Dots */}
      <div className="carousel__dots">
        {SLIDES.map((_, i) => (
          <button key={i} className={`carousel__dot ${i === current ? 'carousel__dot--active' : ''}`} onClick={() => goTo(i)} />
        ))}
      </div>
    </div>
  );
}
