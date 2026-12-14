import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

const sampleTickets = createSampleTickets("",'DEMOFAC00000000001');

/** Billing ticket list. */
const Billing = () => {
  const { t } = useContext(LanguageContext);
  return <TicketListPage title={t('moduleBILL')} description={t('billDescription')} tickets={sampleTickets} />;
};

export default Billing;
