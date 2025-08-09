import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '../context/LanguageContext';
import './Header.css';

const Header = () => {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo-link">
          <img src="/logo.png" alt="GoodOil Logo" className="logo" />
        </Link>

        {/* Burger Button */}
        <div 
          className={`burger ${menuOpen ? 'open' : ''}`} 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <nav className={`nav ${menuOpen ? 'active' : ''}`}>
          <ul className="nav-list">
            <li><Link to="/" className="nav-item" onClick={() => setMenuOpen(false)}>{t('home')}</Link></li>
            <li><Link to="/about" className="nav-item" onClick={() => setMenuOpen(false)}>{t('about')}</Link></li>
            <li><Link to="/branches" className="nav-item" onClick={() => setMenuOpen(false)}>{t('branches')}</Link></li>
            <li><Link to="/contact" className="nav-item" onClick={() => setMenuOpen(false)}>{t('contact')}</Link></li>
          </ul>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
};

export default Header;
