import React, { useState, useRef } from 'react';
import RecipeCard from './RecipeCard';
import RecipeModal from './RecipeModal';
import { useRecipeSearch } from '../hooks/useRecipeSearch';
import './SearchSection.css';

const CHIPS = [
  { label: 'All', value: '' },
  { label: '🥦 Vegetarian', value: 'vegetarian' },
  { label: '🌱 Vegan', value: 'vegan' },
  { label: '🍗 Chicken', value: 'chicken' },
  { label: '🐟 Seafood', value: 'salmon' },
  { label: '🍝 Pasta', value: 'pasta' },
  { label: '🍛 Curry', value: 'curry' },
  { label: '⚡ Quick', value: 'quick easy' },
];

function SearchSection() {
  const [query, setQuery] = useState('');
  const [activeChip, setActiveChip] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const inputRef = useRef(null);
  const { results, loading, search } = useRecipeSearch();

  const handleSearch = (q) => {
    const val = q !== undefined ? q : query;
    search(val);
  };

  const handleChip = (val) => {
    setActiveChip(val);
    setQuery(val);
    search(val);
  };

  return (
    <section className="search-section" id="search">
      <div className="search-section__header">
        <h2>What are you <em>craving?</em></h2>
        <p>Type any ingredient, dish, or cuisine — we'll find it for you.</p>
      </div>

      <div className="search-section__bar">
        <div className="search-wrap">
          <svg className="search-wrap__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            ref={inputRef}
            className="search-wrap__input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            placeholder="e.g. pasta, chicken tikka, avocado toast…"
            autoComplete="off"
          />
          {query && (
            <button className="search-wrap__clear" onClick={() => { setQuery(''); search(''); }}>
              ✕
            </button>
          )}
          <button className="search-wrap__btn" onClick={() => handleSearch()}>
            Search
          </button>
        </div>

        <div className="chips">
          {CHIPS.map((c) => (
            <button
              key={c.value}
              className={`chip ${activeChip === c.value ? 'chip--active' : ''}`}
              onClick={() => handleChip(c.value)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {loading && (
        <div className="search-section__loader">
          <div className="dots"><span /><span /><span /></div>
          <p>Hunting down delicious recipes…</p>
        </div>
      )}

      {!loading && (
        <div className="results-grid">
          {results.length === 0 ? (
            <div className="empty-state">
              <span>🍽️</span>
              <h3>No recipes found</h3>
              <p>Try a different search or browse by category above.</p>
            </div>
          ) : (
            results.map((r, i) => (
              <RecipeCard
                key={r.id || i}
                recipe={r}
                index={i}
                onClick={setSelectedRecipe}
              />
            ))
          )}
        </div>
      )}

      {selectedRecipe && (
        <RecipeModal recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </section>
  );
}

export default SearchSection;
