import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify/unstyled';
import { LanguageContext } from '@/context/LanguageContext';
import { getLsgDetails, getLsgFarmerBankAccounts, getLsgHistory, getLsgStockpilling } from '@/config/listAPI';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { getFileName } from '@/utils/fileUtils';
import {
  LSG_BANK_ACCOUNT_KEYS,
  LSG_DETAILS_KEYS,
  LSG_HISTORY_KEYS,
  LSG_STOCKPILING_KEYS,
  LSG_TICKET_FIELDS,
} from '@/constants/lsg';
import { AttachFileIcon, CheckIcon, StockpilingIcon } from '@/components/icons';
import DataTable from '@/components/common/DataTable';
import Modal from '@/components/common/Modal';
import RequestDetails from './RequestDetails';

const emptyStockpilingPage = { rows: [], totalItems: 0, totalPages: 0 };

/** Loads the LSG details and history together; the details API returns a list with at most one entry. */
const fetchLsgTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getLsgDetails({ ticketId }),
    getLsgHistory({ ticketId }),
  ]);
  const [lsg] = detailsResponse.data;
  return { details: lsg?.lsgDetails ?? {}, attachments: lsg?.attachments ?? [], history: historyResponse.data };
};

/** LSG ticket page: Request Details with stockpiling (paged by the API), attachments and a farmer bank accounts pop-up. */
const LsgRequestDetails = () => {
  const { ticketId } = useParams();
  const { t, language } = useContext(LanguageContext);
  const [stockpilingPage, setStockpilingPage] = useState(emptyStockpilingPage);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isLoadingStockpiling, setIsLoadingStockpiling] = useState(true);
  const [isBankAccountsOpen, setIsBankAccountsOpen] = useState(false);
  const [bankAccounts, setBankAccounts] = useState([]);
  const [isLoadingBankAccounts, setIsLoadingBankAccounts] = useState(false);

  // Reload stockpiling whenever the ticket, page or page size change
  useEffect(() => {
    let isCancelled = false;
    const loadStockpiling = async () => {
      setIsLoadingStockpiling(true);
      try {
        const { data: { stockpiling, pagination } } = await getLsgStockpilling({ ticketId, page, pageSize: limit });
        if (!isCancelled) {
          setStockpilingPage({ rows: stockpiling, totalItems: pagination.total, totalPages: pagination.totalPages });
        }
      } catch (error) {
        console.error('Loading stockpiling failed', error);
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingStockpiling(false);
      }
    };
    loadStockpiling();
    return () => {
      isCancelled = true;
    };
  }, [ticketId, page, limit, t]);

  // A farmer without an LSG gets a 404, shown as an empty table
  const openBankAccounts = async (farmerId) => {
    setIsBankAccountsOpen(true);
    setIsLoadingBankAccounts(true);
    setBankAccounts([]);
    try {
      const { data } = await getLsgFarmerBankAccounts({ FarmerId: farmerId });
      setBankAccounts([{ id: 1, ...data }]);
    } catch (error) {
      console.error('Loading farmer bank accounts failed', error);
      if (error.response?.status !== 404) toast.error(t('somethingWentWrong'));
    } finally {
      setIsLoadingBankAccounts(false);
    }
  };

  const stockpilingColumns = [
    { key: LSG_STOCKPILING_KEYS.stockpiling, header: t('stockpiling'), sortable: false },
    {
      key: LSG_STOCKPILING_KEYS.consignee,
      header: t('consignee'),
      sortable: false,
      render: (row) => (row[LSG_STOCKPILING_KEYS.consignee] ? <CheckIcon className="size-4" aria-label={t('yes')} /> : '-'),
    },
    { key: LSG_STOCKPILING_KEYS.documentNumber, header: t('documentNumberLOrH7'), sortable: false },
    { key: LSG_STOCKPILING_KEYS.loadType, header: t('loadType'), sortable: false },
    { key: LSG_STOCKPILING_KEYS.paymentSettlementAction, header: t('paymentSettlementAction'), sortable: false },
  ];

  const bankAccountColumns = [
    { key: LSG_BANK_ACCOUNT_KEYS.bankAccount, header: t('bankAccountN'), sortable: false },
    { key: LSG_BANK_ACCOUNT_KEYS.quantity, header: t('quantityN'), sortable: false },
    { key: LSG_BANK_ACCOUNT_KEYS.paymentDetail, header: t('paymentDetailN'), sortable: false },
  ];

  const mapLsgTicket = ({ details, attachments, history }) => ({
    status: formatFieldValue(details[LSG_DETAILS_KEYS.status]),
    fields: LSG_TICKET_FIELDS.map(({ labelKey, apiKey, format }) =>
      apiKey
        ? { label: t(labelKey), value: formatFieldValue(details[apiKey], format, language) }
        : {
            label: t(labelKey),
            value: t('viewAccountDetails'),
            onClick: () => openBankAccounts(details[LSG_DETAILS_KEYS.client]),
          },
    ),
    history: history.map((entry) => ({
      id: entry[LSG_HISTORY_KEYS.historyId],
      description: entry[LSG_HISTORY_KEYS.action],
      user: entry[LSG_HISTORY_KEYS.createdBy],
      changedAt: entry[LSG_HISTORY_KEYS.createdDate],
    })),
    sections: [
      {
        id: 'stockpiling-details',
        type: 'table',
        title: t('stockpilingDetails'),
        icon: <StockpilingIcon />,
        columns: stockpilingColumns,
        rows: stockpilingPage.rows,
        rowKey: LSG_STOCKPILING_KEYS.lineId,
        loading: isLoadingStockpiling,
        pagination: {
          page,
          limit,
          totalItems: stockpilingPage.totalItems,
          totalPages: stockpilingPage.totalPages,
          onPageChange: setPage,
          onLimitChange: (size) => {
            setLimit(size);
            setPage(1);
          },
        },
      },
      {
        id: 'attachments',
        type: 'documents',
        title: t('attachment'),
        icon: <AttachFileIcon />,
        documents: attachments.map(({ s3RelativePath }) => ({ id: s3RelativePath, name: getFileName(s3RelativePath) })),
      },
    ],
  });

  return (
    <>
      <RequestDetails fetchTicketDetails={fetchLsgTicket} mapTicketDetails={mapLsgTicket} />
      <Modal
        open={isBankAccountsOpen}
        onOpenChange={setIsBankAccountsOpen}
        title={t('farmerBankAccounts')}
        size="lg"
        hasCloseFooter
      >
        <DataTable columns={bankAccountColumns} rows={bankAccounts} loading={isLoadingBankAccounts} />
      </Modal>
    </>
  );
};

export default LsgRequestDetails;
