# 🍽️ FlavourCraft — Recipe Finder App

A beautiful, production-grade recipe finder built with React. Powered by **TheMealDB** — a completely free, no-signup recipe API.

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm (comes with Node.js)

### Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm start
```

The app opens at **http://localhost:3000** — no API key needed, works out of the box!

---

## 📁 Project Structure

```
src/
├── components/
│   ├── NavBar.js / NavBar.css
│   ├── HeroSection.js / HeroSection.css
│   ├── SearchSection.js / SearchSection.css
│   ├── RecipeCard.js / RecipeCard.css
│   ├── RecipeModal.js / RecipeModal.css
│   ├── AboutSection.js / AboutSection.css
│   └── Footer.js / Footer.css
├── hooks/
│   └── useRecipeSearch.js     ← API logic here
├── data/
│   └── sampleRecipes.js       ← fallback recipes
├── styles/
│   └── global.css
├── App.js
└── index.js
```

---

## 🆓 Recipe API — TheMealDB

This app uses [TheMealDB](https://www.themealdb.com/) — **completely free, no account or API key required**.

- Search by meal name (e.g. "pasta", "chicken")
- Search by category (e.g. "Seafood", "Vegetarian")
- Falls back to 6 built-in sample recipes if offline

---

## ☁️ Deploy to GitHub Pages

```bash
# 1. Install gh-pages
npm install --save-dev gh-pages

# 2. In package.json, add at the top level:
"homepage": "https://YOUR_USERNAME.github.io/flavourcraft"

# 3. In "scripts", add:
"predeploy": "npm run build",
"deploy": "gh-pages -d build"

# 4. Run deploy
npm run deploy
```

Your app goes live at `https://YOUR_USERNAME.github.io/flavourcraft` 🎉

---

## 🛠️ Built With

- React 18
- CSS Modules (zero external UI libraries)
- [TheMealDB](https://www.themealdb.com/) — Free Recipe API
- Playfair Display + DM Sans (Google Fonts)

---

Made with ♥ by FlavourCraft
