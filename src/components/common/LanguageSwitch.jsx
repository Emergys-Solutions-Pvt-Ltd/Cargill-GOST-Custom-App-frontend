import { useContext } from 'react';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import Typography from './Typography';

const LANGUAGE_CODES = ['en', 'es'];

/** EN / ES pill toggle; the active language is highlighted. Clicking switches the app language. */
const LanguageSwitch = ({ className }) => {
  const { language, toggleLanguage, t } = useContext(LanguageContext);

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label={t('switchLanguage')}
      className={cn(
        'flex h-[30px] w-[82px] items-center rounded-full border border-input bg-card p-px outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
        className,
      )}
    >
      {LANGUAGE_CODES.map((code) => {
        const isActive = code === language;
        return (
          <span
            key={code}
            className={cn(
              'flex h-6 w-[38px] items-center justify-center rounded-[13px]',
              isActive ? 'bg-primary text-primary-foreground' : 'text-language-inactive',
            )}
          >
            <Typography variant={isActive ? 'languageOptionActive' : 'languageOption'}>
              {code.toUpperCase()}
            </Typography>
          </span>
        );
      })}
    </button>
  );
};

export default LanguageSwitch;
