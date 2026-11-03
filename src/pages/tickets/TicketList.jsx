import React, { useState, useEffect, useContext } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Search } from 'lucide-react';
import { apiClient } from '../../services/network.service';
import { LanguageContext } from '../../context/LanguageContext';
import { useStatuses } from '../../services/statuses';
import { useSortedRows } from '../../hooks/useSortedRows';
import { TEAMS, fieldValue, useLabel } from '../../utils/appHelper';
import SortableHeader from '../../components/SortableHeader';
import Pager from '../../components/Pager';

const FILTERS = [
  { value: 'none', en: 'None', es: 'Ninguno' },
  { value: 'status', en: 'State', es: 'Estado' },
  { value: 'team', en: 'Assigned Team', es: 'Equipo Asignado' },
  { value: 'date', en: 'Date', es: 'Fecha' }
];

/**
 * Landing Page of every module (CBS GO list): "Filter For" (state / team / date), "Look for" search,
 * the module's own columns (src/config/modules.js), highlighted rows, server paging, local sorting.
 */
const TicketList = () => {
  const { ticketModule } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const label = useLabel();
  const { statuses, statusLabel, statusBadge } = useStatuses();

  const [filterType, setFilterType] = useState('none');
  const [filterValue, setFilterValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  const [tickets, setTickets] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Sort on the displayed value (assigned user name, details fields, ...)
  const rows = tickets.map((ticket) => ({
    ...ticket,
    ...Object.fromEntries(ticketModule.listColumns.map((c) => [`col_${c.key}`, fieldValue(ticket, c)]))
  }));
  const { sorted, sort } = useSortedRows(rows);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setLoading(true);
      setError('');
      try {
        const response = await apiClient.get(`/modules/${ticketModule.id}/tickets`, {
          params: {
            search: searchQuery,
            status: filterType === 'status' && filterValue ? filterValue : 'ALL',
            team: filterType === 'team' && filterValue ? filterValue : 'ALL',
            date: filterType === 'date' ? filterValue : '',
            page,
            limit
          }
        });
        setTickets(response.data.data);
        setTotalItems(response.data.totalItems);
        setTotalPages(response.data.totalPages);
      } catch (err) {
        setTickets([]);
        setError(err.response?.data?.message || 'Failed to load tickets');
      } finally {
        setLoading(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [ticketModule.id, searchQuery, filterType, filterValue, page, limit]);

  const changeFilterType = (type) => {
    setFilterType(type);
    setFilterValue('');
    setPage(1);
  };

  const changeFilterValue = (value) => {
    setFilterValue(value);
    setPage(1);
  };

  const renderCell = (ticket, column) => {
    const value = ticket[`col_${column.key}`];
    if (column.t === 'id') {
      return <Link className="cell-link" to={`/modules/${ticketModule.id}/tickets/${encodeURIComponent(ticket.id)}`}>{value}</Link>;
    }
    if (column.t === 'status') return <span className={`badge ${statusBadge(value)}`}>{statusLabel(value)}</span>;
    return value || '';
  };

  return (
    <div>
      {/* Toolbar: Filter For [type] [value] ........ Look for: [search] */}
      <div className="gost-toolbar">
        <div className="gost-toolbar-group">
          <label htmlFor="filter-type">{t('filterFor', 'Filter For')}</label>
          <select id="filter-type" className="input-field" value={filterType} onChange={(e) => changeFilterType(e.target.value)} style={{ width: 160 }}>
            {FILTERS.map((option) => <option key={option.value} value={option.value}>{label(option)}</option>)}
          </select>
          {filterType === 'status' && (
            <select className="input-field" value={filterValue} onChange={(e) => changeFilterValue(e.target.value)} style={{ width: 230 }} aria-label={t('status', 'Status')}>
              <option value="">{t('allStatuses')}</option>
              {statuses.map((s) => <option key={s.code} value={s.code}>{statusLabel(s.code)}</option>)}
            </select>
          )}
          {filterType === 'team' && (
            <select className="input-field" value={filterValue} onChange={(e) => changeFilterValue(e.target.value)} style={{ width: 200 }} aria-label={t('assignedTeam', 'Assigned Team')}>
              <option value="">{t('allTeams', 'All Teams')}</option>
              {TEAMS.map((team) => <option key={team} value={team}>{t(`team${team.replace(/\s/g, '')}`, team)}</option>)}
            </select>
          )}
          {filterType === 'date' && (
            <input type="date" className="input-field" value={filterValue} onChange={(e) => changeFilterValue(e.target.value)} style={{ width: 170 }} aria-label={t('date', 'Date')} />
          )}
        </div>

        <div className="gost-toolbar-group">
          <label htmlFor="look-for">{t('lookFor', 'Look for')}:</label>
          <div style={{ position: 'relative' }}>
            <input
              id="look-for"
              type="text"
              className="input-field"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setPage(1); }}
              placeholder={t('lookForPlaceholder', 'Ticket, customer, CUIT, user...')}
              style={{ paddingLeft: '2rem', width: 260 }}
            />
            <Search size={15} color="var(--text-secondary)" style={{ position: 'absolute', left: '0.65rem', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>
      </div>

      {error && <div className="form-error">{error}</div>}

      <div className="table-container">
        <table className="gost-table">
          <thead>
            <tr>
              {ticketModule.listColumns.map((column) => (
                <SortableHeader key={column.key} column={`col_${column.key}`} sort={sort}>{label(column)}</SortableHeader>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={ticketModule.listColumns.length} style={{ textAlign: 'center', padding: '2.5rem', color: 'var(--text-secondary)' }}>
                  {t('loadingTickets', 'Loading tickets...')}
                </td>
              </tr>
            ) : sorted.map((ticket) => (
              <tr key={ticket.id} className={ticket.isHighlighted ? 'row-yellow' : undefined}>
                {ticketModule.listColumns.map((column) => <td key={column.key}>{renderCell(ticket, column)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>

        {!loading && !error && sorted.length === 0 && (
          <div className="gost-empty">{t('noTicketsFound', 'No tickets found.')}</div>
        )}
      </div>

      <Pager
        page={page}
        limit={limit}
        totalItems={totalItems}
        totalPages={totalPages}
        loading={loading}
        onPageChange={setPage}
        onLimitChange={(size) => { setLimit(size); setPage(1); }}
        sizes={[10, 20, 50]}
      />
    </div>
  );
};

export default TicketList;
