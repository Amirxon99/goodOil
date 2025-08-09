import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import './Home.css';

const Home = () => {
  const { t } = useLanguage();

  return (
    <div className="home-page">
      <section className="hero-section" style={{ backgroundImage: `url('/photo_2025-07-30_15-20-10.jpg')` }}>
        <div className="hero-overlay"></div>
        <div className="hero-content container">
          <h1 className="hero-title">{t('heroTitle')}</h1>
          <p className="hero-subtitle">{t('heroSubtitle')}</p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">{t('learnMore')}</Link>
            <Link to="/contact" className="btn btn-secondary">{t('contactUs')}</Link>
          </div>
        </div>
      </section>

      <section className="services-section section-padding">
        <div className="container">
          <h2 className="section-title">{t('ourServices')}</h2>
          <div className="services-grid">
            <div className="service-item">
              <img src="/bajik1.jpg" alt="Fuel Quality" className="service-icon" />
              <h3>{t('fuelQuality')}</h3>
              <p>{t('fuelQualityDesc')}</p>
            </div>
            <div className="service-item">
              <img src="/photo_2025-07-26_10-48-58.jpg" alt="Fast Service" className="service-icon" />
              <h3>{t('fastService')}</h3>
              <p>{t('fastServiceDesc')}</p>
            </div>
            <div className="service-item">
              <img src="/bajik.jpg" alt="Loyalty Programs" className="service-icon" />
              <h3>{t('loyaltyPrograms')}</h3>
              <p>{t('loyaltyProgramsDesc')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="fuel-types-section section-padding" style={{ backgroundImage: `url('/bgg.jpg')` }}>
        <div className="fuel-types-overlay"></div>
        <div className="container fuel-types-content">
          <h2 className="section-title white-text">{t('fuelTypes')}</h2>
          <div className="fuel-types-grid">
            <div className="fuel-type-card">
              <h3>{t('ai91')}</h3>
              <p>Premium benzin</p>
            </div>
            <div className="fuel-type-card">
              <h3>{t('ai95')}</h3>
              <p>Super benzin</p>
            </div>
            <div className="fuel-type-card">
              <h3>{t('ai98')}</h3>
              <p>Ultimate benzin</p>
            </div>
            <div className="fuel-type-card">
              <h3>{t('diesel')}</h3>
              <p>Yuqori sifatli dizel</p>
            </div>
            <div className="fuel-type-card">
              <h3>{t('gas')}</h3>
              <p>Siqilgan tabiiy gaz</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section section-padding">
        <div className="container text-center">
          <h2 className="section-title">{t('contactUs')}</h2>
          <p className="cta-text">
            {t('aboutUsText1')}
          </p>
          <Link to="/contact" className="btn btn-primary btn-large">{t('contactUs')}</Link>
        </div>
      </section>
    </div>
  );
};

export default Home;