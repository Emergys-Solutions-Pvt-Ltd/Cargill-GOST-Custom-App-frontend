import { useContext } from 'react';
import { Construction } from 'lucide-react';
import { LanguageContext } from '@/context/LanguageContext';
import Typography from '@/components/common/Typography';

/** Placeholder for sidebar sections that are not built yet. */
const InDevelopment = () => {
  const { t } = useContext(LanguageContext);

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-3 py-20 text-center">
      <Construction className="size-12 text-muted-foreground" aria-hidden="true" />
      <Typography variant="pageHeading">{t('inDevelopment')}</Typography>
      <Typography variant="ticketDescription">{t('inDevelopmentMessage')}</Typography>
    </main>
  );
};

export default InDevelopment;
