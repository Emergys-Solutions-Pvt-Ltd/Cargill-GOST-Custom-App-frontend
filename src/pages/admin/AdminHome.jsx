import React, { useContext } from 'react';
import { LanguageContext } from '../../context/LanguageContext';

// Placeholder until the real page is built
const AdminHome = () => {
  const { t } = useContext(LanguageContext);
  return (
    <main className="p-6">
      <h1>{t('settings')}</h1>
    </main>
  );
};

export default AdminHome;
