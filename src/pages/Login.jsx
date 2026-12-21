import { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { LanguageContext } from '../context/LanguageContext';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import CopyrightFooter from '../components/common/CopyrightFooter';
import cargillLogo from '../assets/cargill_logo.svg';
import loginBackgroundImage from '../assets/loginHonnyImage.svg';
import loginBackGroungImagePng from "../assets/HonyImageLoginPng.png"
import showToast from '../components/common/showToast';
import { storageService } from '../services/storage.service';
import {
  signInWithSso,
  clearSsoSession,
  consumeSsoSignInReturn,
  isSigningOutOfSso,
} from '../services/sso.service';

const Login = () => {
  const { t } = useContext(LanguageContext);
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Active Directory sign-in: no username or password is entered on this page
  const handleLogin = async () => {
    setError('');
    setIsLoading(true);
    try {
      // Without a Microsoft session this goes to the Microsoft sign-in page, so stop here
      const isSsoSignedIn = await signInWithSso();
      if (!isSsoSignedIn) return;
      await login();
      navigate('/daily-action-entries', { replace: true });
    } catch (loginError) {
      console.error('Login failed', loginError);
      // Denied (or failed): forget the Microsoft session too, so the next Login starts over
      await clearSsoSession();
      setError(typeof loginError === 'string' ? loginError : t('loginFailed'));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Signed out by an inactivity timeout or an invalid session: say why. Not while
    // still leaving for the Microsoft sign-out page, which would hide the message.
    const signOutReason = storageService.get('signOutReason');
    if (signOutReason && !isSigningOutOfSso()) {
      storageService.remove('signOutReason');
      showToast(t(signOutReason));
    }

    // Back from the Microsoft sign-in page: carry on with the login without another click
    if (consumeSsoSignInReturn()) handleLogin();
    // Only when the page opens: a language switch (new t) must not show the message or log in again
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
          <Button
            text={isLoading ? t('signingIn') : t('login')}
            className="w-full"
            onClick={handleLogin}
            disabled={isLoading}
          />
          {error && (
            <Typography variant="bodySmall" className="text-destructive">
              {error}
            </Typography>
          )}
        </div>
        <CopyrightFooter className="justify-between border-t border-border pt-4" />
      </section>
    </main>
  );
};

export default Login;
