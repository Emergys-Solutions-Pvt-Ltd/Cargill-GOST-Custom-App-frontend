import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { getSecondarySchoolPaymentFilterOptions, getSecondarySchoolPayments } from '@/config/listAPI';
import { formatDate } from '@/utils/dateUtils';
import { getStatusBadgeVariant } from '@/utils/statusUtils';
import Badge from '@/components/common/Badge';
import TicketListPage from '@/components/common/TicketListPage';

// Filter panel fields that don't come from the filter-options API
const filterAdditionalFields = [{ name: 'date', type: 'dateRange', label: 'createdDate', value: undefined }];

/** Secondary School Payment Ticket list from the API: search on Enter, filter panel, and a server-side paged, sortable table. */
const SecondarySchoolPayment = () => {
  const { t, language } = useContext(LanguageContext);

  const columns = [
    {
      key: 'ticketNumber',
      header: t('ticketNumber'),
      render: (ticket) => (
        <Link
          to={`request-details/${ticket.ticketNumber || ticket.id}`}
          state={{ ticketId: ticket.id }}
          className="text-link hover:underline"
        >
          {ticket.ticketNumber || ticket.id}
        </Link>
      ),
    },
    { key: 'broker', header: t('broker'), className: 'max-w-40 truncate' },
    { key: 'beneficiary', header: t('beneficiary'), className: 'max-w-40 truncate' },
    {
      key: 'createdDate',
      header: t('createdDate'),
      render: (ticket) => (ticket.createdDate ? formatDate(new Date(ticket.createdDate), language) : '-'),
    },
    {
      key: 'status',
      header: t('status'),
      render: (ticket) =>
        ticket.status ? <Badge variant={getStatusBadgeVariant(ticket.status)}>{ticket.status}</Badge> : '-',
    },
    { key: 'team', header: t('team') },
    { key: 'assignedUser', header: t('assignedUser') },
  ];

  return (
    <TicketListPage
      title={t('moduleSSPT')}
      description={t('ssptDescription')}
      customColumns={columns}
      getListFunc={getSecondarySchoolPayments}
      getFilterOptionsFunc={getSecondarySchoolPaymentFilterOptions}
      filterAdditionalFields={filterAdditionalFields}
    />
  );
};

export default SecondarySchoolPayment;
