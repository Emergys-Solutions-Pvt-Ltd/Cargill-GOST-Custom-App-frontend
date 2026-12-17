import { useContext, useState } from 'react';
import { useParams } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import {
  getAdjustmentBankAccount,
  getAdjustmentCountryDetails,
  getAdjustmentDetails,
  getAdjustmentHistory,
} from '@/config/listAPI';
import {
  ADJUSTMENT_BANK_ACCOUNT_COLUMNS,
  ADJUSTMENT_COUNTRY_COLUMNS,
  ADJUSTMENT_TICKET_FIELDS,
} from '@/constants/adjustment';
import { usePagedTable } from '@/hooks/usePagedTable';
import { useTicketMappers } from '@/hooks/useTicketMappers';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { AttachFileIcon, PublicIcon } from '@/components/icons';
import BankAccountModal from '@/components/BankAccountModal';
import RequestDetails from './RequestDetails';

/** Loads the adjustment ticket details and history together. */
const fetchAdjustmentTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getAdjustmentDetails({ ticketId }),
    getAdjustmentHistory({ ticketId }),
  ]);
  return { ...detailsResponse.data, history: historyResponse.data.history };
};

/** Loads one page of country details; the rows have no id, so their position is used. */
const fetchCountryPage = async (body) => {
  const { countryDetails, pagination } = (await getAdjustmentCountryDetails(body)).data;
  return {
    rows: countryDetails.map((row, index) => ({ ...row, id: index })),
    totalItems: pagination.totalItems,
    totalPages: pagination.totalPages,
  };
};

/** Adjustment ticket page: Request Details with country details, attachments and a bank account pop-up. */
const AdjustmentRequestDetails = () => {
  const { ticketId } = useParams();
  const { t } = useContext(LanguageContext);
  const { toFields, toColumns, toHistory, toDocuments } = useTicketMappers();
  const countryTable = usePagedTable(fetchCountryPage, ticketId);
  const [isBankAccountOpen, setIsBankAccountOpen] = useState(false);

  const mapAdjustmentTicket = ({ ticketDetails, attachmentDetails, history }) => ({
    status: formatFieldValue(ticketDetails.status),
    fields: toFields(ADJUSTMENT_TICKET_FIELDS, ticketDetails, () => setIsBankAccountOpen(true)),
    history: toHistory(history),
    sections: [
      {
        id: 'country-details',
        type: 'table',
        title: t('countryDetails'),
        icon: <PublicIcon />,
        columns: toColumns(ADJUSTMENT_COUNTRY_COLUMNS),
        ...countryTable,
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
      <RequestDetails fetchTicketDetails={fetchAdjustmentTicket} mapTicketDetails={mapAdjustmentTicket} />
      {isBankAccountOpen && (
        <BankAccountModal
          ticketId={ticketId}
          fetchBankAccount={getAdjustmentBankAccount}
          columnList={ADJUSTMENT_BANK_ACCOUNT_COLUMNS}
          onClose={() => setIsBankAccountOpen(false)}
        />
      )}
    </>
  );
};

export default AdjustmentRequestDetails;
