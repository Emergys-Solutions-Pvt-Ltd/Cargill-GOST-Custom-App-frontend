import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { createSampleTickets } from '@/utils/sampleTicketUtils';
import TicketListPage from '@/components/common/TicketListPage';

const sampleTickets = createSampleTickets('DAT');

/** Daily Action Entries ticket list. */
const DailyActionEntries = () => {
  const { t } = useContext(LanguageContext);
  return <TicketListPage title={t('dailyActionEntries')} description={t('datDescription')} tickets={sampleTickets} />;
};

export default DailyActionEntries;
