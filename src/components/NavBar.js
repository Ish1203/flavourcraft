import React, { useState, useEffect } from 'react';
import './NavBar.css';

function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__logo" onClick={() => scrollTo('hero')}>
        Flavour<span>Craft</span>
      </div>
      <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        <li><button onClick={() => scrollTo('search')}>Discover</button></li>
        <li><button onClick={() => scrollTo('about')}>About</button></li>
      </ul>
      <button
        className={`navbar__burger ${menuOpen ? 'open' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}

export default NavBar;
