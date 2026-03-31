import React from 'react';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import SearchSection from './components/SearchSection';
import AboutSection from './components/AboutSection';
import Footer from './components/Footer';
import './styles/global.css';

function App() {
  return (
    <div className="App">
      <NavBar />
      <HeroSection />
      <SearchSection />
      <AboutSection />
      <Footer />
    </div>
  );
}

export default App;
