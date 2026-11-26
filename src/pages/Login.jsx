import  { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';

// Placeholder until the real page is built
const Login = () => {
  const { t } = useContext(LanguageContext);
  return (
    <main className="p-6">
      <h1>{t('signIn')}</h1>
    </main>
  );
};

export default Login;
