import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__logo">Flavour<span>Craft</span></div>
        <p>Where every meal tells a story. Made with <span>♥</span> for food lovers everywhere.</p>
        <p className="footer__copy">© {new Date().getFullYear()} FlavourCraft. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
