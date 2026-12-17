import { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import {
  getAfPaymentBankAccount,
  getAfPaymentDetails,
  getAfPaymentHistory,
  getAfPaymentStockpiling,
} from '@/config/listAPI';
import {
  AF_PAYMENT_BANK_ACCOUNT_COLUMNS,
  AF_PAYMENT_STOCKPILING_COLUMNS,
  AF_PAYMENT_TICKET_FIELDS,
} from '@/constants/afPayment';
import { usePagedTable } from '@/hooks/usePagedTable';
import { useTicketMappers } from '@/hooks/useTicketMappers';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { AttachFileIcon, StockpilingIcon } from '@/components/icons';
import BankAccountModal from '@/components/BankAccountModal';
import RequestDetails from './RequestDetails';

/** Loads the AF payment ticket details and history together. */
const fetchAfPaymentTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getAfPaymentDetails({ ticketId }),
    getAfPaymentHistory({ ticketId }),
  ]);
  return { ...detailsResponse.data, history: historyResponse.data.history };
};

const fetchStockpilingPage = async (body) => {
  const { stockpilingDetails, pagination } = (await getAfPaymentStockpiling(body)).data;
  return { rows: stockpilingDetails, totalItems: pagination.totalItems, totalPages: pagination.totalPages };
};

/** AF Payment ticket page: Request Details with stockpiling, attachments and a bank account pop-up. */
const AfPaymentRequestDetails = () => {
  const { ticketId } = useParams();
  const { t } = useContext(LanguageContext);
  const { toFields, toColumns, toHistory, toDocuments } = useTicketMappers();
  const stockpilingTable = usePagedTable(fetchStockpilingPage, ticketId);
  const [isBankAccountOpen, setIsBankAccountOpen] = useState(false);

  const mapAfPaymentTicket = ({ ticketDetails, attachmentDetails, history }) => ({
    status: formatFieldValue(ticketDetails.status),
    fields: toFields(AF_PAYMENT_TICKET_FIELDS, ticketDetails, () => setIsBankAccountOpen(true)),
    history: toHistory(history),
    sections: [
      {
        id: 'stockpiling-details',
        type: 'table',
        title: t('stockpilingDetails'),
        icon: <StockpilingIcon />,
        columns: toColumns(AF_PAYMENT_STOCKPILING_COLUMNS),
        rowKey: 'lineId',
        ...stockpilingTable,
      },
      {
        id: 'attachments',
        type: 'documents',
        title: t('attachment'),
        icon: <AttachFileIcon />,
        documents: toDocuments(attachmentDetails),
      },
    ],
  });

  return (
    <>
      <RequestDetails fetchTicketDetails={fetchAfPaymentTicket} mapTicketDetails={mapAfPaymentTicket} />
      {isBankAccountOpen && (
        <BankAccountModal
          ticketId={ticketId}
          fetchBankAccount={getAfPaymentBankAccount}
          columnList={AF_PAYMENT_BANK_ACCOUNT_COLUMNS}
          onClose={() => setIsBankAccountOpen(false)}
        />
      )}
    </>
  );
};

export default AfPaymentRequestDetails;
