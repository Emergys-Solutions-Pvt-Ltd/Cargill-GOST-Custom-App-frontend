import { useContext, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { getPaymentTicketFilterOptions, getPaymentTickets } from '@/config/listAPI';
import { formatIsoDate, toIsoDate } from '@/utils/dateUtils';
import { FilterAltIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import DataTable from '@/components/common/DataTable';
import FilterPanel from '@/components/common/FilterPanel';
import FilterFields from '@/components/common/FilterFields';
import showToast from '@/components/common/showToast';

const emptyTicketPage = { tickets: [], totalItems: 0, totalPages: 0 };
const emptyFilterOptions = { team: [], status: [], client: [] };

// Badge color per status text from the API; unknown statuses use "info"
const STATUS_BADGE_VARIANTS = {
  Completed: 'success',
  'In Progress': 'info',
  New: 'assigned',
  'Pending Approval': 'pending',
  Rejected: 'error',
};

// Filter config (labels and placeholder are locale keys); select options come from the filter-options API
const initialFilterFields = [
  { name: 'status', type: 'select', label: 'status', placeholder: 'selectPlaceholder', multiple: true, value: [] },
  { name: 'team', type: 'select', label: 'assignedTeam', placeholder: 'selectPlaceholder', multiple: true, value: [] },
  { name: 'client', type: 'select', label: 'client', placeholder: 'selectPlaceholder', multiple: true, value: [] },
  { name: 'date', type: 'dateRange', label: 'createdDate', value: undefined },
];

const hasFilterValue = (value) => (Array.isArray(value) ? value.length > 0 : Boolean(value?.from));

const getFieldValue = (fields, name) => fields.find((field) => field.name === name).value;

/** Filter fields + search text as the API body, e.g. { team: ['BU'], status: [], client: [], createdDateFrom: '2026-01-01', ... }. */
const buildFilterBody = (fields, globalSearch) => {
  const dateRange = getFieldValue(fields, 'date');
  return {
    team: getFieldValue(fields, 'team'),
    status: getFieldValue(fields, 'status'),
    client: getFieldValue(fields, 'client'),
    createdDateFrom: dateRange?.from ? toIsoDate(dateRange.from) : undefined,
    createdDateTo: dateRange?.from ? toIsoDate(dateRange.to ?? dateRange.from) : undefined,
    globalSearch: globalSearch || undefined,
  };
};

/** Payment Ticket Pending list from the API: search on Enter, filter panel, and a server-side paged, sortable table. */
const PaymentTicketPending = () => {
  const { t, language } = useContext(LanguageContext);
  const [ticketPage, setTicketPage] = useState(emptyTicketPage);
  const [isLoadingTickets, setIsLoadingTickets] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterFields, setFilterFields] = useState(initialFilterFields);
  const [appliedFilterFields, setAppliedFilterFields] = useState(initialFilterFields);
  const [filterOptions, setFilterOptions] = useState(emptyFilterOptions);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(15);
  const [sort, setSort] = useState({ column: '', direction: 'asc' });
  // Filter options are fetched once; a ref so loading them doesn't re-run the table effect
  const hasFilterOptionsRef = useRef(false);

  // Reload the table whenever the submitted search, applied filters, page, page size or sort change.
  // The first load also fetches the filter dropdown options (without the selected filters), in parallel.
  useEffect(() => {
    let isCancelled = false;
    const fetchTickets = async () => {
      setIsLoadingTickets(true);
      try {
        const [ticketsResponse, filterOptionsResponse] = await Promise.all([
          getPaymentTickets({
            ...buildFilterBody(appliedFilterFields, submittedSearch),
            page,
            pageSize: limit,
            sort: sort.column ? [{ col: sort.column, dir: sort.direction }] : [],
          }),
          hasFilterOptionsRef.current ? null : getPaymentTicketFilterOptions({}),
        ]);
        if (isCancelled) return;
        const { tickets, pagination } = ticketsResponse.data;
        setTicketPage({ tickets, totalItems: pagination.total, totalPages: pagination.totalPages });
        if (filterOptionsResponse) {
          setFilterOptions(filterOptionsResponse.data);
          hasFilterOptionsRef.current = true;
        }
      } catch {
        if (!isCancelled) showToast(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingTickets(false);
      }
    };
    fetchTickets();
    return () => {
      isCancelled = true;
    };
  }, [appliedFilterFields, submittedSearch, page, limit, sort, t]);

  const filterFieldsWithOptions = filterFields.map((field) =>
    field.type === 'select'
      ? { ...field, options: filterOptions[field.name].map((option) => ({ label: option, value: option })) }
      : field,
  );
  const activeFilterCount = appliedFilterFields.filter((field) => hasFilterValue(field.value)).length;
  // Apply stays disabled until the panel's selection differs from the filters already applied
  const hasFilterChanges =
    JSON.stringify(buildFilterBody(filterFields)) !== JSON.stringify(buildFilterBody(appliedFilterFields));

  const openFilterPanel = () => {
    setFilterFields(appliedFilterFields);
    setIsFilterOpen(true);
  };

  const applyFilters = () => {
    setAppliedFilterFields(filterFields);
    setPage(1);
    setIsFilterOpen(false);
  };

  const handleSearchChange = (event) => setSearchText(event.target.value);

  // Search only runs when the user presses Enter
  const handleSearchKeyDown = (event) => {
    if (event.key !== 'Enter') return;
    setSubmittedSearch(searchText.trim());
    setPage(1);
  };

  const handleLimitChange = (size) => {
    setLimit(size);
    setPage(1);
  };

  // Click a column to sort by it, again to reverse
  const toggleSort = (column) => {
    setSort((current) => ({
      column,
      direction: current.column === column && current.direction === 'asc' ? 'desc' : 'asc',
    }));
    setPage(1);
  };

  const columns = [
    {
      key: 'ticketNumber',
      header: t('ticketNumber'),
      render: (ticket) => (
        <Link to={`request-details/${ticket.ticketNumber}`} className="text-link hover:underline">
          {ticket.ticketNumber}
        </Link>
      ),
    },
    { key: 'client', header: t('client'), className: 'max-w-40 truncate' },
    { key: 'countryStation', header: t('countryStation') },
    { key: 'paymentPriority', header: t('paymentPriority') },
    { key: 'team', header: t('team') },
    { key: 'assignedUser', header: t('assignedUser') },
    {
      key: 'status',
      header: t('status'),
      render: (ticket) =>
        ticket.status ? <Badge variant={STATUS_BADGE_VARIANTS[ticket.status] ?? 'info'}>{ticket.status}</Badge> : '-',
    },
    {
      key: 'createdDate',
      header: t('createdDate'),
      render: (ticket) => (ticket.createdDate ? formatIsoDate(ticket.createdDate, language) : '-'),
    },
  ];

  return (
    <main className="flex flex-col gap-7.5 custom-height-main">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Typography variant="pageHeading">{t('modulePTP')}</Typography>
          <Typography variant="ticketDescription">{t('ptpDescription')}</Typography>
        </div>
        <div className="flex items-center gap-3.5">
          <SearchInput
            value={searchText}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            placeholder={t('search')}
            className="h-8.5"
          />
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
        rows={ticketPage.tickets}
        loading={isLoadingTickets}
        sort={{ ...sort, toggle: toggleSort }}
        pagination={{
          page,
          limit,
          totalItems: ticketPage.totalItems,
          totalPages: ticketPage.totalPages,
          onPageChange: setPage,
          onLimitChange: handleLimitChange,
          sizes: [15, 30, 50, 100],
        }}
      />

      <FilterPanel
        open={isFilterOpen}
        onOpenChange={setIsFilterOpen}
        activeCount={filterFields.filter((field) => hasFilterValue(field.value)).length}
        onReset={() => setFilterFields(initialFilterFields)}
        onApply={applyFilters}
        isApplyDisabled={!hasFilterChanges}
      >
        <FilterFields fields={filterFieldsWithOptions} onChange={setFilterFields} />
      </FilterPanel>
    </main>
  );
};

export default PaymentTicketPending;
