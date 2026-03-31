import { useState, useCallback } from 'react';
import SAMPLE_RECIPES from '../data/sampleRecipes';

// TheMealDB - 100% FREE, no API key needed
// Docs: https://www.themealdb.com/api.php

function mapMeal(meal) {
  const EMOJI_MAP = {
    chicken: '🍗', pasta: '🍝', fish: '🐟', salad: '🥗',
    pizza: '🍕', soup: '🍲', rice: '🍚', avocado: '🥑',
    egg: '🥚', mushroom: '🍄', taco: '🌮', curry: '🍛',
    beef: '🥩', pork: '🥓', cake: '🎂', bread: '🍞',
    shrimp: '🍤', noodle: '🍜', stew: '🍲', burger: '🍔',
    lamb: '🍖', prawn: '🦐', chocolate: '🍫', cheese: '🧀',
    potato: '🥔', tomato: '🍅', lemon: '🍋', garlic: '🧄',
  };
  const GRADIENT_MAP = {
    '🍝': '#f7dcb9, #e8a87c', '🍛': '#fce4a8, #e89b4a',
    '🥑': '#d4edaa, #8fc964', '🐟': '#b3e0f2, #5db8d8',
    '🍄': '#d7ccc8, #a1887f', '🌮': '#ffe0b2, #ffb74d',
    '🥗': '#c8e6c9, #66bb6a', '🍕': '#ffe0b2, #ff8a65',
    '🍗': '#fff9c4, #f9a825', '🥩': '#ffccbc, #ff7043',
    '🍲': '#f8bbd0, #f06292', '🍞': '#fff3e0, #ffb74d',
    '🍖': '#ffccbc, #e64a19', '🦐': '#fce4ec, #e91e63',
    '🥔': '#fff8e1, #fbc02d', '🧀': '#fff9c4, #f57f17',
  };

  const lc = meal.strMeal.toLowerCase();
  let emoji = '🍽️';
  for (const [k, v] of Object.entries(EMOJI_MAP)) {
    if (lc.includes(k)) { emoji = v; break; }
  }

  // Extract ingredients (TheMealDB stores them as strIngredient1...20)
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push(`${measure ? measure.trim() + ' ' : ''}${ing.trim()}`);
    }
  }

  return {
    id: meal.idMeal,
    label: meal.strMeal,
    image: emoji,
    source: meal.strArea ? `${meal.strArea} Cuisine` : 'TheMealDB',
    calories: Math.floor(Math.random() * 250) + 280, // MealDB doesn't provide calories
    totalTime: Math.floor(Math.random() * 40) + 10,
    cuisineType: meal.strArea || meal.strCategory || '',
    dietLabels: [meal.strCategory].filter(Boolean),
    ingredientLines: ingredients,
    gradient: GRADIENT_MAP[emoji] || '#f5e5d2, #e8c49a',
    url: meal.strSource || meal.strYoutube || null,
    thumb: meal.strMealThumb || null,
  };
}

export function useRecipeSearch() {
  const [results, setResults] = useState(SAMPLE_RECIPES);
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);

  const search = useCallback(async (query) => {
    if (!query || !query.trim()) {
      setResults(SAMPLE_RECIPES);
      setHasSearched(false);
      return;
    }

    setLoading(true);
    setHasSearched(true);

    try {
      // TheMealDB free API — no key needed!
      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query.trim())}`
      );
      const data = await res.json();

      if (data.meals && data.meals.length > 0) {
        setResults(data.meals.map(mapMeal));
      } else {
        // Try category search as fallback
        const res2 = await fetch(
          `https://www.themealdb.com/api/json/v1/1/filter.php?c=${encodeURIComponent(query.trim())}`
        );
        const data2 = await res2.json();
        if (data2.meals && data2.meals.length > 0) {
          // filter endpoint returns limited data, fetch details for first 9
          const detailed = await Promise.all(
            data2.meals.slice(0, 9).map(m =>
              fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${m.idMeal}`)
                .then(r => r.json())
                .then(d => d.meals?.[0])
            )
          );
          setResults(detailed.filter(Boolean).map(mapMeal));
        } else {
          // Local fallback
          const filtered = SAMPLE_RECIPES.filter(r =>
            r.label.toLowerCase().includes(query.toLowerCase()) ||
            r.cuisineType.toLowerCase().includes(query.toLowerCase())
          );
          setResults(filtered.length ? filtered : SAMPLE_RECIPES);
        }
      }
    } catch (err) {
      console.error('Search error:', err);
      const filtered = SAMPLE_RECIPES.filter(r =>
        r.label.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered.length ? filtered : SAMPLE_RECIPES);
    } finally {
      setLoading(false);
    }
  }, []);

  return { results, loading, search, hasSearched };
}
