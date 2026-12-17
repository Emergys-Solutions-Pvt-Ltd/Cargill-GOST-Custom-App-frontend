import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import CopyrightFooter from '../components/common/CopyrightFooter';
import cargillLogo from '../assets/cargill_logo.svg';
import loginBackgroundImage from '../assets/loginHonnyImage.svg';
import loginBackGroungImagePng from "../assets/HonyImageLoginPng.png"

const Login = () => {
  const { t } = useContext(LanguageContext);
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen flex-col gap-4 bg-background p-4 md:flex-row justify-between">
      <section className="relative isolate flex basis-3/5 md:basis-210.75 flex-col justify-end gap-2 overflow-hidden rounded-xl p-10 text-primary-foreground">
        <img src={loginBackGroungImagePng} alt="" aria-hidden="true" className="absolute inset-0 -z-10 size-full object-cover" />
        <Typography variant="loginHeroTitle" className="max-w-md">
          {t('enterpriseServicePortal')}
        </Typography>
        <Typography variant="loginHeroDescription" className="max-w-md text-primary-foreground/80">
          {t('enterpriseServicePortalDescription')}
        </Typography>
      </section>

      <section className="flex basis-2/5 flex-col p-8 pb-0">
        <div className="flex flex-1 flex-col justify-center gap-6">
          <img src={cargillLogo} alt={t('cargillLogo')} className="w-24 mb-8" />
          <Typography variant="loginTitle">{t('gostToolName')}</Typography>
          <Typography variant="loginMessage" className="text-login-message">{t('loginAdMessage')}</Typography>
          <Button text={t('login')} className="w-full" onClick={() => navigate('/daily-action-entries')} />
        </div>
        <CopyrightFooter className="justify-between border-t border-border pt-4" />
      </section>
    </main>
  );
};

export default Login;
