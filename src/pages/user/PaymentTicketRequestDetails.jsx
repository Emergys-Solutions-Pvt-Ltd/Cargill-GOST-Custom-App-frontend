import { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LanguageContext } from '@/context/LanguageContext';
import {
  getPaymentTicketCountryDetails,
  getPaymentTicketDetails,
  getPaymentTicketHistory,
  getPendingPaymentDetails
} from '@/config/listAPI';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { getFileName } from '@/utils/fileUtils';
import {
  COUNTRY_DETAILS_COLUMNS,
  COUNTRY_DETAILS_KEYS,
  PAYMENT_TICKET_ATTACHMENT_KEYS,
  PAYMENT_TICKET_DETAILS_KEYS,
  PAYMENT_TICKET_FIELDS,
  PAYMENT_TICKET_HISTORY_KEYS,
  PENDING_PAYMENT_COLUMNS,
  PENDING_PAYMENT_KEYS
} from '@/constants/paymentTicket';
import { AttachFileIcon, CheckIcon, PublicIcon } from '@/components/icons';
import DataTable from '@/components/common/DataTable';
import LinkButton from '@/components/common/LinkButton';
import Modal from '@/components/common/Modal';
import RequestDetails from './RequestDetails';

const emptyCountryPage = { rows: [], totalItems: 0, totalPages: 0 };

/** Loads the payment ticket details and history together. */
const fetchPaymentTicket = async ticketId => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getPaymentTicketDetails({ ticketId }),
    getPaymentTicketHistory({ ticketId })
  ]);
  const { ticketDetails, attachments } = detailsResponse.data;
  return { details: ticketDetails, attachments, history: historyResponse.data };
};

/** Payment Ticket Pending page: Request Details with country details (paged by the API), attachments and a pending payment pop-up. */
const PaymentTicketRequestDetails = () => {
  const { ticketId } = useParams();
  const { t } = useContext(LanguageContext);
  const [countryPage, setCountryPage] = useState(emptyCountryPage);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [isPendingPaymentOpen, setIsPendingPaymentOpen] = useState(false);
  const [pendingPayments, setPendingPayments] = useState([]);
  const [isLoadingPendingPayment, setIsLoadingPendingPayment] = useState(false);

  // Reload country details whenever the ticket, page or page size change
  useEffect(() => {
    let isCancelled = false;
    const loadCountryDetails = async () => {
      setIsLoadingCountries(true);
      try {
        const {
          data: { countryDetails, pagination }
        } = await getPaymentTicketCountryDetails({
          ticketId: "DEMOPTK00000000001",
          page,
          pageSize: limit
        });
        if (!isCancelled) {
          setCountryPage({
            rows: countryDetails,
            totalItems: pagination.total,
            totalPages: pagination.totalPages
          });
        }
      } catch {
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingCountries(false);
      }
    };
    loadCountryDetails();
    return () => {
      isCancelled = true;
    };
  }, [ticketId, page, limit, t]);

  // A line that no longer exists gets a 404, shown as an empty table
  const openPendingPayment = async pendingPaymentId => {
    setIsPendingPaymentOpen(true);
    setIsLoadingPendingPayment(true);
    setPendingPayments([]);
    try {
      const { data } = await getPendingPaymentDetails({ pendingPaymentId });
      setPendingPayments([data]);
    } catch (error) {
      if (error.response?.status !== 404) toast.error(t('somethingWentWrong'));
    } finally {
      setIsLoadingPendingPayment(false);
    }
  };

  const renderCountryCell = (row, { apiKey, type }) => {
    if (type === 'check')
      return row[apiKey] ? (
        <CheckIcon className="size-4" aria-label={t('yes')} />
      ) : (
        '-'
      );
    if (type === 'link') {
      return (
        <LinkButton
          onClick={() => openPendingPayment(row[COUNTRY_DETAILS_KEYS.id])}>
          {formatFieldValue(row[apiKey])}
        </LinkButton>
      );
    }
    return formatFieldValue(row[apiKey]);
  };

  const countryColumns = COUNTRY_DETAILS_COLUMNS.map(column => ({
    key: column.apiKey,
    header: t(column.labelKey),
    sortable: false,
    render: row => renderCountryCell(row, column)
  }));

  const pendingPaymentColumns = PENDING_PAYMENT_COLUMNS.map(
    ({ labelKey, apiKey }) => ({
      key: apiKey,
      header: t(labelKey),
      sortable: false
    })
  );

  const mapPaymentTicket = ({ details, attachments, history }) => ({
    status: formatFieldValue(details[PAYMENT_TICKET_DETAILS_KEYS.status]),
    fields: PAYMENT_TICKET_FIELDS.map(({ labelKey, apiKey }) => ({
      label: t(labelKey),
      value: formatFieldValue(details[apiKey])
    })),
    // History rows have no id, so the position (already newest first) is used
    history: history.map((entry, index) => ({
      id: index,
      description: entry[PAYMENT_TICKET_HISTORY_KEYS.action],
      user: entry[PAYMENT_TICKET_HISTORY_KEYS.createdBy],
      changedAt: entry[PAYMENT_TICKET_HISTORY_KEYS.createdDate]
    })),
    sections: [
      {
        id: 'country-details',
        type: 'table',
        title: t('countryDetails'),
        icon: <PublicIcon />,
        columns: countryColumns,
        rows: countryPage.rows,
        rowKey: COUNTRY_DETAILS_KEYS.id,
        loading: isLoadingCountries,
        pagination: {
          page,
          limit,
          totalItems: countryPage.totalItems,
          totalPages: countryPage.totalPages,
          onPageChange: setPage,
          onLimitChange: size => {
            setLimit(size);
            setPage(1);
          }
        }
      },
      {
        id: 'attachments',
        type: 'documents',
        title: t('attachment'),
        icon: <AttachFileIcon />,
        documents: attachments.map(attachment => ({
          id: attachment[PAYMENT_TICKET_ATTACHMENT_KEYS.attachmentId],
          name: getFileName(
            attachment[PAYMENT_TICKET_ATTACHMENT_KEYS.relativePath]
          )
        }))
      }
    ]
  });

  return (
    <>
      <RequestDetails
        fetchTicketDetails={fetchPaymentTicket}
        mapTicketDetails={mapPaymentTicket}
      />
      <Modal
        open={isPendingPaymentOpen}
        onOpenChange={setIsPendingPaymentOpen}
        title={t('pagePendingPayment')}
        size="lg"
        hasCloseFooter>
        <DataTable
          columns={pendingPaymentColumns}
          rows={pendingPayments}
          rowKey={PENDING_PAYMENT_KEYS.id}
          loading={isLoadingPendingPayment}
        />
      </Modal>
    </>
  );
};

export default PaymentTicketRequestDetails;
