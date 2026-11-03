import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import Modal from './Modal';

/** "Label  value" pairs in a responsive grid (pop-up header fields). */
const PairGrid = ({ pairs }) => (
  <div className="gost-pairs">
    {pairs.map(([label, value]) => (
      <React.Fragment key={label}>
        <div className="gost-pair-label">{label}</div>
        <div className="gost-pair-value">{value ?? ''}</div>
      </React.Fragment>
    ))}
  </div>
);

const CloseFooter = ({ onClose }) => {
  const { t } = useContext(LanguageContext);
  return (
    <div className="modal-actions">
      <button type="button" className="btn btn-primary" onClick={onClose}>{t('close', 'Close')}</button>
    </div>
  );
};

/** Bank account lines: "Cuenta Bancaria n | Cantidad n | Detalle de Pago n" (at least `minRows` rows). */
const AccountLines = ({ accounts, minRows = 6 }) => {
  const { t } = useContext(LanguageContext);
  const rows = Array.from({ length: Math.max(minRows, accounts?.length ?? 0) }, (_, i) => accounts?.[i] ?? {});
  return (
    <div className="gost-accounts">
      {rows.map((account, i) => (
        <div key={i} className="gost-account-row">
          <span className="gost-pair-label">{t('bankAccountN', 'Bank Account')} {i + 1}:</span>
          <span>{account.account ?? ''}</span>
          <span className="gost-pair-label">{t('quantityN', 'Quantity')} {i + 1}</span>
          <span>{account.quantity ?? ''}</span>
          <span className="gost-pair-label">{t('paymentDetailN', 'Payment Detail')} {i + 1}:</span>
          <span>{account.paymentDetail ?? ''}</span>
        </div>
      ))}
    </div>
  );
};

/** LSG / Adjustment / AF Payment: "Ver Detalles de La Cuenta" -> Farmer Bank Accounts. */
export const BankAccountsModal = ({ accounts, onClose }) => {
  const { t } = useContext(LanguageContext);
  return (
    <Modal title={t('farmerBankAccounts', 'Farmer Bank Accounts')} onClose={onClose} width={760}>
      <div className="gost-modal-scroll">
        <AccountLines accounts={accounts} />
      </div>
      <CloseFooter onClose={onClose} />
    </Modal>
  );
};

/** Payment Ticket Pending / LSG / Adjustment: a producer document row -> Pending Payment. */
export const PendingPaymentModal = ({ row, onClose }) => {
  const { t } = useContext(LanguageContext);
  const d = row.data ?? {};
  return (
    <Modal title={t('pagePendingPayment', 'Pending Payment')} onClose={onClose} width={760}>
      <div className="gost-modal-scroll">
        <PairGrid
          pairs={[
            [t('daysDelay', 'Days Delay'), d.daysDelay],
            [t('harvest', 'Harvest'), d.harvest],
            [t('transmitter', 'Transmitter'), d.transmitter],
            [t('detail', 'Detail'), d.detail],
            [t('billingType', 'Billing Type'), d.billingType],
            [t('createdDate', 'Created Date'), d.createdDate],
            [t('aging', 'Aging'), d.aging],
            [t('aging2', 'Aging 2'), d.aging2]
          ]}
        />
        <AccountLines accounts={d.accounts} minRows={7} />
      </div>
      <CloseFooter onClose={onClose} />
    </Modal>
  );
};

/** Daily Action Ticket: an Authorizations Sales Outstanding row -> its payment accounts. */
export const AuthorizationModal = ({ row, ticket, onClose }) => {
  const { t } = useContext(LanguageContext);
  const d = row.data ?? {};
  return (
    <Modal title={t('pageAuthorizationsSalesOutstanding', 'Authorizations Sales Outstanding')} onClose={onClose} width={720}>
      <div className="gost-modal-scroll">
        <PairGrid
          pairs={[
            [t('farmerName', 'Farmer Name'), ticket.producerName],
            [t('subsidiary', 'Subsidiary'), ticket.branch],
            [t('cuit', 'CUIT'), ticket.producerTaxId],
            [t('salesDate', 'Sales Date'), d.salesDate],
            [t('salesTons', 'Sales Tons'), d.salesTons],
            [t('tonsPendingCertified', 'Tons Pending to Be Certified'), d.tonsPendingCertified]
          ]}
        />
        <div className="gost-accounts">
          {(d.accounts ?? []).map((account, i) => (
            <div key={i} className="gost-account-row">
              <span className="gost-pair-label">{t('accountNumberN', 'Account Number')} {i + 1}</span>
              <span>{account.account}</span>
              <span className="gost-pair-label">{t('quantity', 'Quantity')}</span>
              <span>{account.type}</span>
              <span className="gost-pair-label">{t('amount', 'Amount')}</span>
              <span style={{ textAlign: 'right' }}>{account.amount ?? ''}</span>
            </div>
          ))}
        </div>
        <label className="gost-check-label">
          <input type="checkbox" checked={!!d.vatIncluded} disabled /> {t('vatIncluded', 'VAT included')}
        </label>
      </div>
      <CloseFooter onClose={onClose} />
    </Modal>
  );
};

/** An attachment in the browser PDF viewer (signed same-origin URL), with open / download links. */
export const AttachmentPreviewModal = ({ attachment, onClose }) => {
  const { t } = useContext(LanguageContext);
  return (
    <Modal title={attachment.fileName} onClose={onClose} width={960}>
      <iframe className="gost-preview-frame" src={`${attachment.url}#toolbar=1&navpanes=0&view=FitH`} title={attachment.fileName} />
      <div className="modal-actions">
        <a className="btn btn-outline" href={attachment.url} target="_blank" rel="noopener noreferrer">{t('openInNewTab', 'Open in a new tab')}</a>
        <a className="btn btn-outline" href={`${attachment.url}&download=1`}>{t('download', 'Download')}</a>
        <button type="button" className="btn btn-primary" onClick={onClose}>{t('close', 'Close')}</button>
      </div>
    </Modal>
  );
};
