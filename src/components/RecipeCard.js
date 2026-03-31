import React from 'react';
import './RecipeCard.css';

function RecipeCard({ recipe, onClick, index }) {
  const tags = [recipe.cuisineType, recipe.dietLabels?.[0], recipe.totalTime > 0 ? `${recipe.totalTime} min` : null].filter(Boolean);

  return (
    <div
      className="recipe-card"
      onClick={() => onClick(recipe)}
      style={{ animationDelay: `${index * 0.07}s` }}
    >
      <div className="recipe-card__thumb">
        <div
          className="recipe-card__thumb-inner"
          style={{ background: `linear-gradient(135deg, ${recipe.gradient || '#f5e5d2, #e8c49a'})` }}
        >
          {recipe.image || '🍽️'}
        </div>
        <span className="recipe-card__cals">{recipe.calories} kcal</span>
      </div>
      <div className="recipe-card__info">
        <span className="recipe-card__source">{recipe.source}</span>
        <h3 className="recipe-card__title">{recipe.label}</h3>
        <div className="recipe-card__tags">
          {tags.map((t, i) => <span key={i} className="recipe-card__tag">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

export default RecipeCard;
