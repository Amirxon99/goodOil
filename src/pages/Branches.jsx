import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Branches.css';

const Branches = () => {
  const { t } = useLanguage();

  const branches = [
    {
      id: 1,
      name: t('branch1'),
      address: 'Chilonzor tumani, Bunyodkor shoh ko\'chasi, 15',
      hours: t('open247'),
      mapLink: 'https://maps.app.goo.gl/example1' // Replace with actual map link
    },
    {
      id: 2,
      name: t('branch2'),
      address: 'Registon maydoni, 5',
      hours: t('openHours'),
      mapLink: 'https://maps.app.goo.gl/example2'
    },
    {
      id: 3,
      name: t('branch3'),
      address: 'Buxoro, Bahouddin Naqshband ko\'chasi, 12',
      hours: t('open247'),
      mapLink: 'https://maps.app.goo.gl/example3'
    },
    {
      id: 4,
      name: t('branch4'),
      address: 'Farg\'ona sh., Al-Farg\'oniy ko\'chasi, 20',
      hours: t('openHours'),
      mapLink: 'https://maps.app.goo.gl/example4'
    },
    {
      id: 5,
      name: t('branch5'),
      address: 'Andijon sh., Bobur shoh ko\'chasi, 30',
      hours: t('open247'),
      mapLink: 'https://maps.app.goo.gl/example5'
    },
    {
      id: 6,
      name: t('branch6'),
      address: 'Nukus sh., Berdaq ko\'chasi, 5',
      hours: t('openHours'),
      mapLink: 'https://maps.app.goo.gl/example6'
    },
  ];

  return (
    <div className="branches-page section-padding">
      <div className="container">
        <h1 className="page-title">{t('branchesTitle')}</h1>
        <p className="branches-intro-text">{t('branchesText')}</p>

        <div className="branches-grid">
          {branches.map(branch => (
            <div key={branch.id} className="branch-card">
              <h3>{branch.name}</h3>
              <p><strong>{t('branchLocation')}</strong> {branch.address}</p>
              <p><strong>{t('branchHours')}</strong> {branch.hours}</p>
              {branch.mapLink && (
                <a href={branch.mapLink} target="_blank" rel="noopener noreferrer" className="btn btn-primary branch-map-btn">
                  {t('findUsOnMap')}
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Branches;