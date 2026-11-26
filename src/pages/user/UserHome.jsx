import React, { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';

// Placeholder until the real page is built
const UserHome = () => {
  const { t } = useContext(LanguageContext);
  return (
    <main className="p-6">
      <h1>{t('home')}</h1>
    </main>
  );
};

export default UserHome;
