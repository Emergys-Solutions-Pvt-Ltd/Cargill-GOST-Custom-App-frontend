import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { getDailyActionFilterOptions, getDailyActionTickets } from '@/config/listAPI';
import { formatIsoDate } from '@/utils/dateUtils';
import { getStatusBadgeVariant } from '@/utils/statusUtils';
import Badge from '@/components/common/Badge';
import TicketListPage from '@/components/common/TicketListPage';

// Filter panel fields that don't come from the filter-options API
const filterAdditionalFields = [{ name: 'date', type: 'dateRange', label: 'createdDate', value: undefined }];

/** Daily Action Entries ticket list from the API: search on Enter, filter panel, and a server-side paged, sortable table. */
const DailyActionEntries = () => {
  const { t, language } = useContext(LanguageContext);

  const columns = [
    {
      key: 'ticketNumber',
      header: t('ticketNumber'),
      render: (ticket) => (
        <Link to={`request-details/${ticket.id}`} className="text-link hover:underline">
          {ticket.ticketNumber || ticket.id}
        </Link>
      ),
    },
    { key: 'subsidiary', header: t('subsidiary') },
    { key: 'farmerName', header: t('farmerName'), className: 'max-w-40 truncate' },
    { key: 'team', header: t('team') },
    { key: 'assignedUser', header: t('assignedUser') },
    {
      key: 'status',
      header: t('status'),
      render: (ticket) =>
        ticket.status ? <Badge variant={getStatusBadgeVariant(ticket.status)}>{ticket.status}</Badge> : '-',
    },
    {
      key: 'createdDate',
      header: t('createdDate'),
      render: (ticket) => (ticket.createdDate ? formatIsoDate(ticket.createdDate, language) : '-'),
    },
  ];

  return (
    <TicketListPage
      title={t('dailyActionEntries')}
      description={t('datDescription')}
      customColumns={columns}
      getListFunc={getDailyActionTickets}
      getFilterOptionsFunc={getDailyActionFilterOptions}
      filterAdditionalFields={filterAdditionalFields}
    />
  );
};

export default DailyActionEntries;
