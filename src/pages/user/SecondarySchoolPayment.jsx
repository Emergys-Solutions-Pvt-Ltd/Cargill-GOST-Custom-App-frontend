import { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { getSecondarySchoolPaymentTickets } from '@/services/secondarySchoolPayment.service';
import { formatIsoDate, toIsoDate } from '@/utils/dateUtils';
import { FilterAltIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import DataTable from '@/components/common/DataTable';
import FilterPanel from '@/components/common/FilterPanel';
import FilterFields from '@/components/common/FilterFields';

const STATUS_KEYS = ['statusAssignedPayment', 'statusAssignedForControl', 'statusPendingExecution', 'statusCompleted'];
const TEAM_KEYS = ['teamPayment', 'teamControl', 'teamSettlement'];

// Filter config (labels, placeholders and option labels are locale keys); each field carries its selected `value`
const initialFilterFields = [
  {
    name: 'status',
    type: 'select',
    label: 'status',
    placeholder: 'selectPlaceholder',
    multiple: true,
    options: STATUS_KEYS.map((key) => ({ label: key, value: key })),
    value: [],
  },
  {
    name: 'team',
    type: 'select',
    label: 'assignedTeam',
    placeholder: 'selectPlaceholder',
    multiple: true,
    options: TEAM_KEYS.map((key) => ({ label: key, value: key })),
    value: [],
  },
  { name: 'date', type: 'dateRange', label: 'date', value: undefined },
];

const hasFilterValue = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value?.from));

const matchesFilter = (ticket, { name, value }) => {
  if (!hasFilterValue(value)) return true;
  if (name === 'status') return value.includes(ticket.status.labelKey);
  if (name === 'team') return value.includes(ticket.team);
  const fromDate = toIsoDate(value.from);
  const toDate = toIsoDate(value.to ?? value.from);
  return ticket.date >= fromDate && ticket.date <= toDate;
};

/** Secondary School Payment Ticket list: search, filter panel and a paged, sortable table. */
const SecondarySchoolPayment = () => {
  const { t, language } = useContext(LanguageContext);
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterFields, setFilterFields] = useState(initialFilterFields);
  const [appliedFilterFields, setAppliedFilterFields] = useState(initialFilterFields);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    const loadTickets = async () => {
      try {
        setTickets(await getSecondarySchoolPaymentTickets());
      } finally {
        setIsLoading(false);
      }
    };
    loadTickets();
  }, []);

  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleTickets = tickets.filter(
    (ticket) =>
      [ticket.id, ticket.corridor, ticket.beneficiary].some((text) => text.toLowerCase().includes(normalizedSearch)) &&
      appliedFilterFields.every((field) => matchesFilter(ticket, field)),
  );
  const ticketsOnPage = visibleTickets.slice((page - 1) * limit, page * limit);
  const activeFilterCount = appliedFilterFields.filter((field) => hasFilterValue(field.value)).length;

  const openFilterPanel = () => {
    setFilterFields(appliedFilterFields);
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    setAppliedFilterFields(filterFields);
    setPage(1);
    setIsFilterOpen(false);
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setPage(1);
  };

  const handleLimitChange = (size) => {
    setLimit(size);
    setPage(1);
  };

  const columns = [
    {
      key: 'id',
      header: t('ticketNumber'),
      render: (ticket) => (
        <Link to={`request-details/${ticket.id}`} className="text-link hover:underline">
          {ticket.id}
        </Link>
      ),
    },
    { key: 'corridor', header: t('corridor'), className: 'max-w-40 truncate' },
    { key: 'beneficiary', header: t('beneficiary'), className: 'max-w-40 truncate' },
    { key: 'date', header: t('date'), render: (ticket) => formatIsoDate(ticket.date, language) },
    {
      key: 'status',
      header: t('status'),
      sortable: false,
      render: (ticket) => <Badge variant={ticket.status.variant}>{t(ticket.status.labelKey)}</Badge>,
    },
    { key: 'team', header: t('team'), render: (ticket) => t(ticket.team) },
    { key: 'assignedUser', header: t('assignedUser'), sortable: false },
  ];

  return (
    <main className="flex flex-col gap-7.5 custom-height-main">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Typography variant="pageHeading">{t('moduleSSPT')}</Typography>
          <Typography variant="ticketDescription">{t('ssptDescription')}</Typography>
        </div>
        <div className="flex items-center gap-3.5">
          <SearchInput value={searchText} onChange={handleSearchChange} placeholder={t('search')} className="h-8.5" />
          <Button
            text={t('filter')}
            className="h-8.5"
            activeCount={activeFilterCount}
            icon={<FilterAltIcon />}
            variant="outline"
            color="cancel"
            onClick={openFilterPanel}
          />
        </div>
      </header>

      <DataTable
        columns={columns}
        rows={ticketsOnPage}
        loading={isLoading}
        pagination={{
          page,
          limit,
          totalItems: visibleTickets.length,
          totalPages: Math.ceil(visibleTickets.length / limit),
          onPageChange: setPage,
          onLimitChange: handleLimitChange,
        }}
      />

      <FilterPanel
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        activeCount={filterFields.filter((field) => hasFilterValue(field.value)).length}
        onReset={() => setFilterFields(initialFilterFields)}
        onApply={applyFilters}
      >
        <FilterFields fields={filterFields} onChange={setFilterFields} />
      </FilterPanel>
    </main>
  );
};

export default SecondarySchoolPayment;
