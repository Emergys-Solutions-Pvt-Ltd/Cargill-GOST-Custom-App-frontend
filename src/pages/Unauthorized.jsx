import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

const Unauthorized = () => {
  const { t } = useContext(LanguageContext);
  return (
    <main className="p-6">
      <h1>{t('noAccess')}</h1>
      <p>{t('noAccessMessage')}</p>
    </main>
  );
};

export default Unauthorized;
