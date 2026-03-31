import React from 'react';
import './HeroSection.css';

function HeroSection() {
  const scrollToSearch = () =>
    document.getElementById('search')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="hero__bg-orb hero__bg-orb--1" />
      <div className="hero__bg-orb hero__bg-orb--2" />

      <div className="hero__content">
        <p className="hero__eyebrow">✦ Culinary Discovery</p>
        <h1 className="hero__title">
          Find recipes<br />you'll <em>love</em><br />to cook
        </h1>
        <p className="hero__desc">
          Search thousands of hand-curated dishes. Filter by diet, cuisine,
          or whatever's sitting in your pantry right now.
        </p>
        <button className="hero__cta" onClick={scrollToSearch}>
          Explore Recipes
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </button>
      </div>

      <div className="hero__visual" aria-hidden="true">
        <div className="hero__card hero__card--main">
          <div className="hero__card-img" style={{ background: 'linear-gradient(135deg,#f7dcb9,#e8a87c)' }}>
            🍝
          </div>
          <div className="hero__card-body">
            <span className="hero__card-label">Italian · 30 min</span>
            <h3>Spaghetti Carbonara</h3>
            <div className="hero__card-meta">
              <span className="hero__badge">⭐ 4.9</span>
              <span>480 kcal</span>
            </div>
          </div>
        </div>

        <div className="hero__card hero__card--side">
          <div className="hero__card-img hero__card-img--sm" style={{ background: 'linear-gradient(135deg,#ffe0b2,#ffb74d)' }}>
            🌮
          </div>
          <div className="hero__card-body hero__card-body--sm">
            <span className="hero__card-label">Mexican · 25 min</span>
            <h3>Crispy Fish Tacos</h3>
          </div>
        </div>

        <div className="hero__card hero__card--float">
          <div className="hero__card-img hero__card-img--sm" style={{ background: 'linear-gradient(135deg,#d4edaa,#8fc964)' }}>
            🥑
          </div>
          <div className="hero__card-body hero__card-body--sm">
            <span className="hero__card-label">Vegan · 10 min</span>
            <h3>Avocado Toast</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
