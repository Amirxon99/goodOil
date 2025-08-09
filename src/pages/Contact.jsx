import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import './Contact.css';

const Contact = () => {
  const { t } = useLanguage();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Xabar yuborildi! (Bu faqat demo funksiyasi)');
    // Implement actual form submission logic here
  };

  return (
    <div className="contact-page section-padding">
      <div className="container">
        <h1 className="page-title">{t('contactTitle')}</h1>

        <div className="contact-info-form-grid">
          <div className="contact-info">
            <h2>{t('contactUs')}</h2>
            <p><strong>{t('contactAddress')}</strong> {t('contactAddressValue')}</p>
            <p><strong>{t('contactPhone')}</strong> +998 71 123 45 67</p>
            <p><strong>{t('contactEmail')}</strong> info@goodoil.uz</p>

            <div className="social-links">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="https://telegram.org" target="_blank" rel="noopener noreferrer">Telegram</a>
            </div>
          </div>

          <div className="contact-form-container">
            <h2>{t('contactFormTitle')}</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">{t('contactName')}</label>
                <input type="text" id="name" name="name" required />
              </div>
              <div className="form-group">
                <label htmlFor="email">{t('contactEmail')}</label>
                <input type="email" id="email" name="email" placeholder={t('contactEmailPlaceholder')} required />
              </div>
              <div className="form-group">
                <label htmlFor="message">{t('contactMessage')}</label>
                <textarea id="message" name="message" rows="5" required></textarea>
              </div>
              <button type="submit" className="btn btn-primary">{t('contactSendMessage')}</button>
            </form>
          </div>
        </div>

        <div className="map-container">
          <h2 className="section-title">{t('findUsOnMap')}</h2>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.7106000000003!2d69.2400736157429!3d41.31115197927001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38ae8b0cc379e9c3%3A0x1d4ad6cde1f1919f!2sTashkent%20City%20Park!5e0!3m2!1sen!2s!4v1678901234567!5m2!1sen!2s"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="GoodOil Location on Map"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;