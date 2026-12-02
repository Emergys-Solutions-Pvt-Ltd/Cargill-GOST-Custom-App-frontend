import { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import { formatIsoDate, toIsoDate } from '@/utils/dateUtils';
import { FilterAltIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import Badge from '@/components/common/Badge';
import DataTable from '@/components/common/DataTable';
import FilterPanel from '@/components/common/FilterPanel';
import FilterFields from '@/components/common/FilterFields';

const SAMPLE_COMPANIES = [
  'J. V. AGRA S.R.L.',
  'SESICO S A',
  'GRAIN BUSINESS S.A.',
  'INTAGRO PUBLICIDAD S.A.',
  'COMMERCIAL AGRO S.R.L.',
  'ENRIQUE R ZENI Y CIA S.A.',
];
const SAMPLE_STATUSES = [
  { labelKey: 'statusAssignedPayment', variant: 'assigned' },
  { labelKey: 'statusAssignedForControl', variant: 'info' },
  { labelKey: 'statusPendingExecution', variant: 'pending' },
  { labelKey: 'statusCompleted', variant: 'success' },
];
const SAMPLE_TEAMS = ['teamPayment', 'teamControl', 'teamSettlement'];

/** 50 sample Daily Action Entries tickets. `date` is ISO (YYYY-MM-DD) so it sorts correctly. */
const sampleTickets = Array.from({ length: 50 }, (_, index) => {
  const company = SAMPLE_COMPANIES[index % SAMPLE_COMPANIES.length];
  return {
    id: `DAT-${String(3826 - index).padStart(6, '0')}`,
    corridor: company,
    beneficiary: company,
    date: `2026-01-${String((index % 28) + 1).padStart(2, '0')}`,
    status: SAMPLE_STATUSES[index % SAMPLE_STATUSES.length],
    team: SAMPLE_TEAMS[index % SAMPLE_TEAMS.length],
    assignedUser: '',
  };
});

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

/** Daily Action Entries ticket list: search, filter panel and a paged, sortable table. */
const DailyActionEntries = () => {
  const { t, language } = useContext(LanguageContext);
  const [searchText, setSearchText] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterFields, setFilterFields] = useState(initialFilterFields);
  const [appliedFilterFields, setAppliedFilterFields] = useState(initialFilterFields);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const normalizedSearch = searchText.trim().toLowerCase();
  const visibleTickets = sampleTickets.filter(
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
    <main className="flex flex-col gap-7.5 ">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-2">
          <Typography variant="pageHeading">{t('dailyActionEntries')}</Typography>
          <Typography variant="ticketDescription">{t('datDescription')}</Typography>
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

export default DailyActionEntries;
