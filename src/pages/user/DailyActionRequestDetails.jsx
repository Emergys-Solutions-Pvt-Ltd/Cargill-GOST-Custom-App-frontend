import { useContext } from 'react';
import { useParams } from 'react-router-dom';
import { LanguageContext } from '@/context/LanguageContext';
import {
  getAuthorizationSalesOutstanding,
  getBalanceProducer,
  getBillPendingFreights,
  getDailyActionDetails,
  getDailyActionHistory,
  getServicesPendingBills,
  getUnsoldStocks,
} from '@/config/listAPI';
import {
  AUTHORIZATION_SALES_COLUMNS,
  BALANCE_PRODUCER_COLUMNS,
  DAILY_ACTION_TICKET_FIELDS,
  PENDING_CERTIFICATE_COLUMNS,
  UNSOLD_STOCK_COLUMNS,
} from '@/constants/dailyActionEntries';
import { usePagedTable } from '@/hooks/usePagedTable';
import { useTicketMappers } from '@/hooks/useTicketMappers';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import authorizationsIcon from '@/assets/icons/authorizations-sales-outstanding.svg';
import {
  AccountBalanceIcon,
  AttachFileIcon,
  LocalShippingIcon,
  ReceiptLongIcon,
  StockpilingIcon,
} from '@/components/icons';
import RequestDetails from './RequestDetails';

/** Loads the daily action ticket details and history together. */
const fetchDailyActionTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getDailyActionDetails({ ticketId }),
    getDailyActionHistory({ ticketId }),
  ]);
  return { ...detailsResponse.data, history: historyResponse.data.history };
};

/** Page loader for a table API that returns its rows under `rowsKey`. */
const createPageFetcher = (getRows, rowsKey) => async (body) => {
  const { data } = await getRows(body);
  return { rows: data[rowsKey], totalItems: data.pagination.total, totalPages: data.pagination.totalPages };
};

const fetchAuthorizationPage = createPageFetcher(getAuthorizationSalesOutstanding, 'authorizationSalesOutstanding');
const fetchBalancePage = createPageFetcher(getBalanceProducer, 'balanceProducer');
const fetchServicesPage = createPageFetcher(getServicesPendingBills, 'servicesPendingBills');
const fetchFreightsPage = createPageFetcher(getBillPendingFreights, 'billPendingFreights');
const fetchStocksPage = createPageFetcher(getUnsoldStocks, 'unsoldStocks');

/** Daily Action Entries ticket page: Request Details with five tables (each paged by its own API) and attachments. */
const DailyActionRequestDetails = () => {
  const { ticketId } = useParams();
  const { t } = useContext(LanguageContext);
  const { toFields, toColumns, toHistory, toDocuments } = useTicketMappers();
  const authorizationTable = usePagedTable(fetchAuthorizationPage, ticketId);
  const balanceTable = usePagedTable(fetchBalancePage, ticketId);
  const servicesTable = usePagedTable(fetchServicesPage, ticketId);
  const freightsTable = usePagedTable(fetchFreightsPage, ticketId);
  const stocksTable = usePagedTable(fetchStocksPage, ticketId);

  const mapDailyActionTicket = ({ ticket, attachments, history }) => ({
    status: formatFieldValue(ticket.Status),
    fields: toFields(DAILY_ACTION_TICKET_FIELDS, ticket),
    history: toHistory(history),
    sections: [
      {
        id: 'authorizations-sales-outstanding',
        type: 'table',
        title: t('pageAuthorizationsSalesOutstanding'),
        icon: <img src={authorizationsIcon} alt="" aria-hidden="true" />,
        columns: toColumns(AUTHORIZATION_SALES_COLUMNS),
        ...authorizationTable,
      },
      {
        id: 'balance-producer',
        type: 'table',
        title: t('balanceProducer'),
        icon: <AccountBalanceIcon />,
        columns: toColumns(BALANCE_PRODUCER_COLUMNS),
        ...balanceTable,
      },
      {
        id: 'services-pending-bills',
        type: 'table',
        title: t('servicesPendingBill'),
        icon: <ReceiptLongIcon />,
        columns: toColumns(PENDING_CERTIFICATE_COLUMNS),
        ...servicesTable,
      },
      {
        id: 'bill-pending-freights',
        type: 'table',
        title: t('billPendingFreights'),
        icon: <LocalShippingIcon />,
        columns: toColumns(PENDING_CERTIFICATE_COLUMNS),
        ...freightsTable,
      },
      {
        id: 'unsold-stocks',
        type: 'table',
        title: t('unsoldStocks'),
        icon: <StockpilingIcon />,
        columns: toColumns(UNSOLD_STOCK_COLUMNS),
        ...stocksTable,
      },
      {
        id: 'attachments',
        type: 'documents',
        title: t('attachment'),
        icon: <AttachFileIcon />,
        documents: toDocuments(attachments),
      },
    ],
  });

  return <RequestDetails fetchTicketDetails={fetchDailyActionTicket} mapTicketDetails={mapDailyActionTicket} />;
};

export default DailyActionRequestDetails;
