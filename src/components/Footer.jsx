import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Footer.css';

const Footer = () => {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <img src="/loggo.jpg" alt="GoodOil Logo" className="footer-logo" />
          <p>&copy; {currentYear} GoodOil. {t('allRightsReserved')}</p>
        </div>
        <nav className="footer-nav">
          <ul className="footer-nav-list">
            <li><Link to="/privacy-policy" className="footer-nav-item">{t('privacyPolicy')}</Link></li>
            <li><Link to="/terms-of-service" className="footer-nav-item">{t('termsOfService')}</Link></li>
            <li><Link to="/contact" className="footer-nav-item">{t('contact')}</Link></li>
          </ul>
        </nav>
      </div>
    </footer>
  );
};

export default Footer;