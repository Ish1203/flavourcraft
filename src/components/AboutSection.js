import React from 'react';
import './AboutSection.css';

const STATS = [
  { num: '50K+', label: 'Curated Recipes' },
  { num: '120+', label: 'Cuisines Covered' },
  { num: '2M+', label: 'Happy Cooks' },
];

const FEATURES = [
  { icon: '🔍', title: 'Smart Search', desc: 'Search by ingredient, dish name, cuisine or dietary preference.' },
  { icon: '🌱', title: 'Diet Filters', desc: 'Vegan, vegetarian, gluten-free, paleo — filtered in seconds.' },
  { icon: '⏱️', title: 'Time-Aware', desc: 'Filter by how much time you have. Quick weeknight or slow weekend.' },
];

function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="about-section__inner">
        <p className="about-section__eyebrow">✦ Our Story</p>
        <h2>Cooking is an <em>art</em>,<br />and we're here to help</h2>
        <p className="about-section__desc">
          FlavourCraft brings together a curated collection of recipes from home cooks
          and professional chefs around the world. Whether you're a beginner or a seasoned pro,
          there's always something new to discover.
        </p>

        <div className="about-section__stats">
          {STATS.map((s) => (
            <div key={s.label} className="about-stat">
              <span className="about-stat__num">{s.num}</span>
              <span className="about-stat__label">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="about-section__features">
          {FEATURES.map((f) => (
            <div key={f.title} className="feature-card">
              <span className="feature-card__icon">{f.icon}</span>
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
