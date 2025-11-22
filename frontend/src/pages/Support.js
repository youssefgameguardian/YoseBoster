import React from 'react';
import { useTranslation } from 'react-i18next';

const Support = () => {
  const { t } = useTranslation();

  return (
    <div className="container">
      <div className="support-info">
        <h1>{t('support.title')}</h1>
        <p>{t('support.subtitle')}</p>
        <p style={{ marginTop: '2rem', fontSize: '1.2rem' }}>
          {t('support.email')}
        </p>
      </div>
    </div>
  );
};

export default Support;
