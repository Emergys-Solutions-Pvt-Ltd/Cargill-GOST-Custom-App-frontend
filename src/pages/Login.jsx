import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import cargillLogo from '../assets/cargill_logo.svg';

const Login = () => {
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen flex-col gap-4 bg-background p-4 md:flex-row">
      <section className="flex basis-3/5 flex-col justify-end gap-2 rounded-xl bg-linear-to-b from-login-panel-start to-login-panel-end p-10 text-primary-foreground">
        <Typography variant="displayHeading" className="max-w-xs">
          {t('enterpriseServicePortal')}
        </Typography>
        <Typography variant="bodySmall" className="max-w-md text-primary-foreground/80">
          {t('enterpriseServicePortalDescription')}
        </Typography>
      </section>

      <section className="flex basis-2/5 flex-col justify-center gap-6 p-8">
        <img src={cargillLogo} alt={t('cargillLogo')} className="w-24" />
        <Typography variant="sectionHeading">{t('gostToolName')}</Typography>
        <Typography className="text-login-message">{t('loginAdMessage')}</Typography>
        <Button className="w-full" onClick={() => navigate('/badges')}>
          {t('login')}
        </Button>
      </section>
    </main>
  );
};

export default Login;
