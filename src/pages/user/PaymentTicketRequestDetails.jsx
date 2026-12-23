import { useContext, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { toast } from 'react-toastify/unstyled';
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
  PENDING_PAYMENT_BANK_FIELDS,
  PENDING_PAYMENT_FIELDS
} from '@/constants/paymentTicket';
import { AttachFileIcon, CheckIcon, PublicIcon } from '@/components/icons';
import FieldGrid from '@/components/common/FieldGrid';
import LinkButton from '@/components/common/LinkButton';
import Modal from '@/components/common/Modal';
import Typography from '@/components/common/Typography';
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
  // The URL shows the ticket number; the id the APIs need comes in the router state
  const { ticketId: ticketNumber } = useParams();
  const { state } = useLocation();
  const ticketId = state?.ticketId ?? ticketNumber;
  const { t } = useContext(LanguageContext);
  const [countryPage, setCountryPage] = useState(emptyCountryPage);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isLoadingCountries, setIsLoadingCountries] = useState(true);
  const [isPendingPaymentOpen, setIsPendingPaymentOpen] = useState(false);
  const [pendingPayment, setPendingPayment] = useState(null);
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
          ticketId,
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
      } catch (error) {
        console.error('Loading country details failed', error);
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

  // A line that no longer exists gets a 404, shown as "no data found"
  const openPendingPayment = async pendingPaymentId => {
    setIsPendingPaymentOpen(true);
    setIsLoadingPendingPayment(true);
    setPendingPayment(null);
    try {
      const { data } = await getPendingPaymentDetails({ ticketId: pendingPaymentId });
      setPendingPayment(data);
    } catch (error) {
      console.error('Loading pending payment details failed', error);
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

  const toPendingPaymentFields = fieldList =>
    fieldList.map(({ labelKey, number, apiKey }) => ({
      label: t(labelKey, { number }),
      value: formatFieldValue(pendingPayment[apiKey])
    }));

  const renderPendingPayment = () => {
    if (isLoadingPendingPayment || !pendingPayment) {
      return (
        <Typography variant="bodySmall" className="py-2 text-center text-muted-foreground">
          {isLoadingPendingPayment ? t('loading') : t('noDataFound')}
        </Typography>
      );
    }
    // Two grids so the bank account rows start on a new line, as in the design
    return (
      <div className="flex flex-col gap-5">
        <FieldGrid fields={toPendingPaymentFields(PENDING_PAYMENT_FIELDS)} className="grid-cols-1 gap-5 sm:grid-cols-3" />
        <FieldGrid fields={toPendingPaymentFields(PENDING_PAYMENT_BANK_FIELDS)} className="grid-cols-1 gap-5 sm:grid-cols-3" />
      </div>
    );
  };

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
        title={t('pendingPaymentTitle', { ticketId: ticketNumber })}
        size="xl"
        hasCloseFooter>
        {renderPendingPayment()}
      </Modal>
    </>
  );
};

export default PaymentTicketRequestDetails;
