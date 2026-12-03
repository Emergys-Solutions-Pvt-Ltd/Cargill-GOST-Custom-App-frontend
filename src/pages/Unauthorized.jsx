import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { MailIcon, RefreshIcon } from '@/components/icons';
import Typography from '../components/common/Typography';
import Button from '../components/common/Button';
import error404Image from '@/assets/error-404.svg';

// TODO: placeholder until the real support address / URL is available
const SUPPORT_URL = 'https://www.google.com';

/**
 * "Page not found" (404) screen: unknown URLs and records that don't exist. Try Again reloads the page.
 * The left navigation panel is hidden while it is shown.
 */
const UnAuthorized = () => {
  const { t } = useContext(LanguageContext);
  const [isRetrying, setIsRetrying] = useState(false);

  // Show "Trying again..." for one frame before the page reloads
  const tryAgain = () => {
    setIsRetrying(true);
    requestAnimationFrame(() => setTimeout(() => window.location.reload()));
  };

  const contactSupport = () => window.open(SUPPORT_URL, '_blank', 'noopener,noreferrer');

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-16.25 py-16 text-center">
      <div className="flex flex-col items-center gap-16.25">
        <Typography variant="errorTitle" as="h1" className="text-error-title">
          {t('pageNotFound')}
        </Typography>
        <div className="flex flex-col items-center gap-14.5">
          {/* 404 illustration from Figma; its box is 117px tall and the drawing overflows it slightly, as in the design */}
          <div className="flex h-29.25 w-77.5 items-center justify-center">
            <img src={error404Image} alt="" aria-hidden="true" className="max-w-none" />
          </div>
          <Typography variant="errorMessage" className="max-w-185.5 text-error-message">
            {t('pageNotFoundMessage')}
          </Typography>
        </div>
      </div>
      <div className="flex gap-5">
        <Button
          text={t('contactSupport')}
          icon={<MailIcon />}
          variant="outline"
          color="success"
          className="min-w-39.75"
          onClick={contactSupport}
        />
        <Button
          text={isRetrying ? t('tryingAgain') : t('tryAgain')}
          icon={<RefreshIcon />}
          className="min-w-26.75"
          onClick={tryAgain}
          disabled={isRetrying}
        />
      </div>
    </div>
  );
};

export default UnAuthorized;