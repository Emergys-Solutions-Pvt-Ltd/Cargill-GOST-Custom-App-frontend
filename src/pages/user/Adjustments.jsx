import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

// Sample tickets until the Adjustments list API is available
const sampleTickets = createSampleTickets("", 'DEMOLSG00000000001');

/** Adjustments ticket list. */
const Adjustments = () => {
  const { t } = useContext(LanguageContext);
  return (
    <TicketListPage title={t('adjustments')} description={t('adjustmentsDescription')} tickets={sampleTickets} />
  );
};

export default Adjustments;
