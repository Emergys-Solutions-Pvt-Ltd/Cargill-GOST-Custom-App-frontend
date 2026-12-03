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
        'relative flex h-7.5 w-20.4 items-center justify-center rounded-full border border-input bg-card p-px outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0.7 left-px h-6 w-9.5 rounded-full bg-primary  transition-transform duration-300 ease-in-out',
          language === 'es' && 'translate-x-9.5',
        )}
      />
      {LANGUAGE_CODES.map((code) => {
        const isActive = code === language;
        return (
          <span
            key={code}
            className={cn(
              'relative flex h-6 w-9.5 items-center justify-center transition-colors duration-300',
              isActive ? 'text-primary-foreground' : 'text-language-inactive',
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
