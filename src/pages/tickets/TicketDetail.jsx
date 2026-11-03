import React, { useContext, useState } from 'react';
import { Link, useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { ArrowLeft, Eye } from 'lucide-react';
import { LanguageContext } from '../../context/LanguageContext';
import { useStatuses } from '../../services/statuses';
import { useTicket } from '../../hooks/useTicket';
import { fieldValue, useLabel } from '../../utils/appHelper';
import Accordion from '../../components/Accordion';
import SectionTable from '../../components/SectionTable';
import { AttachmentPreviewModal, AuthorizationModal, BankAccountsModal, PendingPaymentModal } from '../../components/TicketModals';

/**
 * Detail Page of every module, laid out as the CBS GO ticket screens (read only):
 *   two-column form of the module's fields (src/config/modules.js: detailRows), observation boxes,
 *   "View History" and "View Account Details" links, then the module's collapsible tables
 *   (rows may open a pop-up) and Attach File.
 */
const TicketDetail = () => {
  const { ticketId } = useParams();
  const { ticketModule, moduleName } = useOutletContext();
  const { t } = useContext(LanguageContext);
  const label = useLabel();
  const { statusLabel, statusBadge } = useStatuses();
  const navigate = useNavigate();
  const { ticket, error } = useTicket(ticketModule.id, ticketId);

  const [modal, setModal] = useState(null); // { type: 'authorization' | 'pendingPayment' | 'bankAccounts' | 'attachment', ... }

  const backButton = (
    <button type="button" className="btn btn-outline" onClick={() => navigate(`/modules/${ticketModule.id}/tickets`)}>
      <ArrowLeft size={15} /> {t('backToTicketsOf', { module: moduleName })}
    </button>
  );

  if (error) {
    return (
      <div>
        <div style={{ marginBottom: '0.9rem' }}>{backButton}</div>
        <div className="form-error">{error}</div>
      </div>
    );
  }
  if (!ticket) {
    return <div style={{ padding: '2rem', color: 'var(--text-secondary)' }}>{t('loadingTicket', 'Loading ticket...')}</div>;
  }

  const historyPath = `/modules/${ticketModule.id}/tickets/${encodeURIComponent(ticket.id)}/history`;
  const openAttachment = (fileName) => {
    const attachment = ticket.attachments.find((a) => a.fileName === fileName);
    if (attachment) setModal({ type: 'attachment', attachment });
  };

  const renderValue = (field) => {
    const value = fieldValue(ticket, field);
    switch (field.type) {
      case 'status':
        return <span className={`badge ${statusBadge(ticket.status)}`}>{statusLabel(ticket.status)}</span>;
      case 'textarea':
        return <div className="gost-textbox">{value ?? ''}</div>;
      case 'history':
        return <Link className="gost-link" to={historyPath}>{t('viewHistory', 'View History')}</Link>;
      case 'bankAccounts':
        return (
          <button type="button" className="gost-link" onClick={() => setModal({ type: 'bankAccounts' })}>
            {t('viewAccountDetails', 'View Account Details')}
          </button>
        );
      case 'attachment':
        return value ? <button type="button" className="gost-link" onClick={() => openAttachment(value)}>{value}</button> : '';
      default:
        return value ?? '';
    }
  };

  const renderField = (field, key) =>
    field ? (
      <React.Fragment key={key}>
        <div className="gost-field-label">{label(field)}</div>
        <div className="gost-field-value">{renderValue(field)}</div>
      </React.Fragment>
    ) : (
      <React.Fragment key={key}>
        <div />
        <div />
      </React.Fragment>
    );

  return (
    <div>
      <div className="flex-between" style={{ marginBottom: '0.9rem', gap: '1rem', flexWrap: 'wrap' }}>
        {backButton}
        <span className="gost-readonly-tag"><Eye size={14} /> {t('readOnly', 'Read only')}</span>
      </div>

      <div className="gost-form">
        {ticketModule.detailRows.map((row, i) =>
          row === 'gap' ? (
            <div key={i} className="gost-form-gap" />
          ) : (
            <React.Fragment key={i}>
              {renderField(row[0], `${i}-l`)}
              {renderField(row[1], `${i}-r`)}
            </React.Fragment>
          )
        )}
      </div>

      {ticketModule.sections.map((section) => {
        if (section.attachments) {
          return (
            <Accordion key={section.key} title={label(section)} count={ticket.attachments.length}>
              <div className="gost-section-bar">{t('attachment', 'Attachment')}</div>
              {ticket.attachments.length === 0 ? (
                <div className="gost-empty">{t('noAttachments', 'No attachments for this ticket.')}</div>
              ) : (
                <ul className="gost-attachment-list">
                  {ticket.attachments.map((attachment) => (
                    <li key={attachment.id}>
                      <button type="button" className="gost-link" onClick={() => setModal({ type: 'attachment', attachment })}>{t('view', 'View')}</button>
                      <span aria-hidden="true"> | </span>
                      <a className="gost-link" href={`${attachment.url}&download=1`}>{t('download', 'Download')}</a>
                      <span aria-hidden="true"> | </span>
                      <span>{attachment.fileName}</span>
                      {attachment.size && <span className="gost-muted"> ({attachment.size})</span>}
                    </li>
                  ))}
                </ul>
              )}
            </Accordion>
          );
        }

        const rows = ticket.sections[section.key] ?? [];
        return (
          <Accordion key={section.key} title={label(section)} count={rows.length}>
            {section.controls === 'settleByAmount' && (
              <div className="gost-section-controls">
                <label className="gost-check-label"><input type="checkbox" disabled /> {t('amount', 'Amount')}:</label>
                <label className="gost-check-label"><input type="checkbox" disabled /> {t('settleByAmount', 'Settle by amount')}:</label>
                <label className="gost-check-label"><input type="checkbox" disabled /> {t('vatIncluded', 'VAT included')}</label>
              </div>
            )}
            <SectionTable
              columns={section.columns}
              rows={rows}
              onOpenAttachment={openAttachment}
              onRowClick={section.rowModal ? (row) => setModal({ type: section.rowModal, row }) : undefined}
            />
          </Accordion>
        );
      })}

      {modal?.type === 'authorization' && <AuthorizationModal row={modal.row} ticket={ticket} onClose={() => setModal(null)} />}
      {modal?.type === 'pendingPayment' && <PendingPaymentModal row={modal.row} onClose={() => setModal(null)} />}
      {modal?.type === 'bankAccounts' && <BankAccountsModal accounts={ticket.details?.bankAccounts} onClose={() => setModal(null)} />}
      {modal?.type === 'attachment' && <AttachmentPreviewModal attachment={modal.attachment} onClose={() => setModal(null)} />}
    </div>
  );
};

export default TicketDetail;
