import React, { useContext } from 'react';
import { Link, useOutletContext, useParams } from 'react-router-dom';
import { History } from 'lucide-react';
import { LanguageContext } from '../../context/LanguageContext';
import { useTicket } from '../../hooks/useTicket';

/** "Changed <b>Status</b> from A to <b>B</b>." / "Deleted X in <b>Assigned User</b>." / "Created." */
const ActionText = ({ entry }) => {
  const { t } = useContext(LanguageContext);
  if (entry.action === 'Created') return <>{t('historyCreated', 'Created.')}</>;
  if (entry.action === 'Deleted') {
    return <>{t('historyDeleted', 'Deleted')} {entry.oldValue} {t('historyIn', 'in')} <strong>{entry.fieldName}</strong>.</>;
  }
  if (entry.action === 'Changed' && entry.fieldName) {
    return (
      <>
        {t('historyChanged', 'Changed')} <strong>{entry.fieldName}</strong>
        {entry.oldValue && <> {t('historyFrom', 'from')} {entry.oldValue}</>} {t('historyTo', 'to')} <strong>{entry.newValue}</strong>.
      </>
    );
  }
  return <>{[entry.action, entry.comment].filter(Boolean).join(': ')}</>;
};

/**
 * History page of every module ("STL <module> History for <ticket>"), newest first.
 * Changes made at the same time by the same user are grouped: date and user appear once.
 */
const TicketHistory = () => {
  const { ticketId } = useParams();
  const { ticketModule } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const { ticket, error } = useTicket(ticketModule.id, ticketId);

  if (error) return <div className="form-error">{error}</div>;
  if (!ticket) return <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>{t('loadingTicket', 'Loading ticket...')}</div>;

  const detailPath = `/modules/${ticketModule.id}/tickets/${encodeURIComponent(ticket.id)}`;

  return (
    <div>
      <div className="gost-history-header">
        <History size={34} className="gost-history-icon" aria-hidden="true" />
        <div>
          <div className="gost-history-for">{t('historyFor', { name: ticketModule.historyTitle })}</div>
          <h2 className="gost-history-code">{ticket.id}</h2>
          <Link className="gost-link" to={detailPath}>{ticketModule.historyTitle}: {ticket.id}</Link>
        </div>
      </div>

      {ticket.history.length === 0 ? (
        <div className="gost-empty">{t('noHistory', 'No history for this ticket.')}</div>
      ) : (
        <div className="table-container">
          <table className="gost-history-table">
            <thead>
              <tr>
                <th>{t('createdDate', 'Created Date')}</th>
                <th>{t('user', 'User')}</th>
                <th>{t('historyAction', 'Action')}</th>
              </tr>
            </thead>
            <tbody>
              {ticket.history.map((entry, i) => {
                const previous = ticket.history[i - 1];
                const sameGroup = previous && previous.performedAt === entry.performedAt && previous.performedBy === entry.performedBy;
                return (
                  <tr key={entry.id} className={sameGroup ? 'grouped' : undefined}>
                    <td style={{ whiteSpace: 'nowrap' }}>{sameGroup ? '' : entry.performedAt}</td>
                    <td>{sameGroup ? '' : <span className="gost-user">{entry.performedBy}</span>}</td>
                    <td><ActionText entry={entry} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TicketHistory;
