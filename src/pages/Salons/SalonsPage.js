import React, { useState, useMemo } from 'react';
import SalonCard from '../../components/SalonCard/SalonCard';
import { SALONS, ALL_TAGS } from '../../data/salons';
import './SalonsPage.css';

export default function SalonsPage() {
  const [search, setSearch] = useState('');
  const [activeTag, setActiveTag] = useState('All');
  const [sortBy, setSortBy] = useState('rating');

  const filtered = useMemo(() => {
    let list = SALONS.filter((s) => {
      const matchTag = activeTag === 'All' || s.tags.includes(activeTag);
      const q = search.toLowerCase();
      const matchSearch = s.name.toLowerCase().includes(q) || s.area.toLowerCase().includes(q);
      return matchTag && matchSearch;
    });

    if (sortBy === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
    if (sortBy === 'wait') list = [...list].sort((a, b) => a.wait - b.wait);
    if (sortBy === 'reviews') list = [...list].sort((a, b) => b.reviews - a.reviews);

    return list;
  }, [search, activeTag, sortBy]);

  return (
    <div className="salons-page">
      <div className="container">
        {/* Header */}
        <div className="salons-page__header">
          <h1 className="salons-page__title">Find Your Perfect Salon</h1>
          <p className="text-muted">Discover nearby salons and book instantly</p>
        </div>

        {/* Search + Sort */}
        <div className="salons-page__toolbar">
          <input
            className="form-control salons-page__search"
            type="text"
            placeholder="Search by name or area…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="form-control salons-page__sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="rating">Sort: Top Rated</option>
            <option value="wait">Sort: Lowest Wait</option>
            <option value="reviews">Sort: Most Reviewed</option>
          </select>
        </div>

        {/* Tag Filters */}
        <div className="salons-page__tags">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              className={`pill-filter ${activeTag === tag ? 'active' : ''}`}
              onClick={() => setActiveTag(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Result count */}
        <p className="salons-page__count text-muted">
          {filtered.length} salon{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="salons-page__grid">
            {filtered.map((salon) => (
              <SalonCard key={salon.id} salon={salon} />
            ))}
          </div>
        ) : (
          <div className="salons-page__empty">
            <div className="salons-page__empty-icon">🔍</div>
            <h3>No salons found</h3>
            <p className="text-muted">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
