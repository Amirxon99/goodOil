import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './About.css';

const About = () => {
  const { t } = useLanguage();

  return (
    <div className="about-page section-padding">
      <div className="container">
        <h1 className="page-title">{t('aboutUsTitle')}</h1>

        <div className="about-content">
          <div className="about-text-block">
            <p>{t('aboutUsText1')}</p>
            <p>{t('aboutUsText2')}</p>
          </div>
          <div className="about-image-block">
            <img src="/photo_2025-07-30_15-20-10.jpg" alt="GoodOil Truck" className="about-image" />
          </div>
        </div>

        <div className="mission-values-section">
          <div className="mission-block">
            <h2>{t('ourMission')}</h2>
            <p>{t('missionText')}</p>
          </div>
          <div className="values-block">
            <h2>{t('ourValues')}</h2>
            <p>{t('valuesText')}</p>
          </div>
        </div>

        <div className="brand-gallery">
          <h2>GoodOil Brand</h2>
          <div className="gallery-grid">
            <img src="/photo_2025-07-30_15-20-04.jpg" alt="GoodOil Badges" />
            <img src="/b.jpg" alt="GoodOil Background" />
            <img src="/b2.jpg" alt="GoodOil Background" />
            <img src="/b3.jpg" alt="GoodOil Background" />
            <img src="/b4.jpg" alt="GoodOil Background" />
            <img src="/b5.jpg" alt="GoodOil Background" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;