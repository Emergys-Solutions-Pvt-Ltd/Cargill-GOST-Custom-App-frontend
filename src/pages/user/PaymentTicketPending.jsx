import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

const sampleTickets = createSampleTickets('PTP');

/** Payment Ticket Pending ticket list. */
const PaymentTicketPending = () => {
  const { t } = useContext(LanguageContext);
  return <TicketListPage title={t('modulePTP')} description={t('ptpDescription')} tickets={sampleTickets} />;
};

export default PaymentTicketPending;
