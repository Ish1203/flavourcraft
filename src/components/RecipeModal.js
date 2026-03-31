import React, { useEffect } from 'react';
import './RecipeModal.css';

function RecipeModal({ recipe, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!recipe) return null;

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true">
        <div className="modal__header">
          <div
            className="modal__thumb"
            style={{ background: `linear-gradient(135deg, ${recipe.gradient || '#f5e5d2, #e8c49a'})` }}
          >
            <span>{recipe.image || '🍽️'}</span>
          </div>
          <button className="modal__close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="modal__body">
          <span className="modal__source">{recipe.source}</span>
          <h2 className="modal__title">{recipe.label}</h2>

          <div className="modal__stats">
            <div className="modal__stat">
              <span className="modal__stat-val">{recipe.calories}</span>
              <span className="modal__stat-lbl">Calories</span>
            </div>
            <div className="modal__stat">
              <span className="modal__stat-val">{recipe.totalTime > 0 ? `${recipe.totalTime}m` : '—'}</span>
              <span className="modal__stat-lbl">Cook Time</span>
            </div>
            <div className="modal__stat">
              <span className="modal__stat-val">{(recipe.ingredientLines || []).length}</span>
              <span className="modal__stat-lbl">Ingredients</span>
            </div>
            {recipe.dietLabels?.[0] && (
              <div className="modal__stat">
                <span className="modal__stat-val modal__stat-val--tag">{recipe.dietLabels[0]}</span>
                <span className="modal__stat-lbl">Diet</span>
              </div>
            )}
          </div>

          <div className="modal__section">
            <h4>Ingredients</h4>
            <ul>
              {(recipe.ingredientLines || []).map((ing, i) => (
                <li key={i}>{ing}</li>
              ))}
            </ul>
          </div>

          {recipe.url && (
            <a href={recipe.url} target="_blank" rel="noopener noreferrer" className="modal__link">
              View Full Recipe →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default RecipeModal;
