import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

// Sample tickets until the AF Payment list API is available
const sampleTickets = createSampleTickets("", "DEMOAFP00000000001");

/** AF Payment ticket list. */
const AfPayment = () => {
  const { t } = useContext(LanguageContext);
  return <TicketListPage title={t('moduleAFP')} description={t('afpDescription')} tickets={sampleTickets} />;
};

export default AfPayment;
