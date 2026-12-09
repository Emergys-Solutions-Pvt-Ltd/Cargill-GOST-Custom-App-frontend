import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

// Sample tickets until the LSG list API is available
const sampleTickets = createSampleTickets('LSG', 'DEMOLSG00000000001');

/** LSG ticket list. */
const Lsg = () => {
  const { t } = useContext(LanguageContext);
  return (
    <TicketListPage
      title={t('moduleLSG')}
      description={t('lsgDescription')}
      tickets={sampleTickets}
    />
  );
};

export default Lsg;
