import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import Typography from './Typography';
import Divider from './Divider';

/** "© {year} Cargill, Incorporated. All Rights Reserved. | Privacy Policy" footer; the year is the current year. */
const CopyrightFooter = ({ privacyPolicyUrl, className }) => {
  const { t } = useContext(LanguageContext);

  return (
    <footer className={cn('flex items-center justify-center gap-3', className)}>
      <Typography variant="footerText" className="text-footer-text">
        {t('copyrightNotice', { year: new Date().getFullYear() })}
      </Typography>
      <Divider orientation="vertical" className="h-3 bg-disabled data-vertical:self-center" />
      <Typography
        as="a"
        variant="footerLink"
        href={privacyPolicyUrl}
        target="_blank"
        rel="noreferrer"
        className="text-primary hover:underline"
      >
        {t('privacyPolicy')}
      </Typography>
    </footer>
  );
};

export default CopyrightFooter;
