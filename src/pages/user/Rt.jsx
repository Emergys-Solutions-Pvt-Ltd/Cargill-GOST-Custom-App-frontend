import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

// Sample tickets until the RT list API is available
const sampleTickets = createSampleTickets('RT');

/** RT ticket list. */
const Rt = () => {
  const { t } = useContext(LanguageContext);
  return <TicketListPage title={t('moduleRT')} description={t('rtDescription')} tickets={sampleTickets} />;
};

export default Rt;
