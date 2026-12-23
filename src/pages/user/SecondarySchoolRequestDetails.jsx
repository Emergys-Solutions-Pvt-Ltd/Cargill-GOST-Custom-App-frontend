import { useContext, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { LanguageContext } from '@/context/LanguageContext';
import { getSsptDetails, getSsptElevatorDetails, getSsptHistory } from '@/config/listAPI';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { getFileName } from '@/utils/fileUtils';
import {
  SSPT_ATTACHMENT_KEYS,
  SSPT_DETAILS_KEYS,
  SSPT_ELEVATOR_COLUMNS,
  SSPT_ELEVATOR_KEYS,
  SSPT_HISTORY_KEYS,
} from '@/constants/secondarySchoolPayment';
import { AttachFileIcon, StockpilingIcon } from '@/components/icons';
import RequestDetails from './RequestDetails';

const emptyElevatorPage = { rows: [], totalItems: 0, totalPages: 0 };

/** Loads the ticket details and history together. */
const fetchSsptTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getSsptDetails({ ticketId }),
    getSsptHistory({ ticketId }),
  ]);
  const { ticket, attachments } = detailsResponse.data;
  return { details: ticket, attachments, history: historyResponse.data };
};

/** Secondary School Payment ticket page: Request Details with elevator details (paged by the API) and attachments. */
const SecondarySchoolRequestDetails = () => {
  // The URL shows the ticket number; the id the APIs need comes in the router state
  const { ticketId: ticketNumber } = useParams();
  const { state } = useLocation();
  const ticketId = state?.ticketId ?? ticketNumber;
  const { t, language } = useContext(LanguageContext);
  const [elevatorPage, setElevatorPage] = useState(emptyElevatorPage);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [isLoadingElevators, setIsLoadingElevators] = useState(true);

  // Reload elevator details whenever the ticket, page or page size change
  useEffect(() => {
    let isCancelled = false;
    const loadElevatorDetails = async () => {
      setIsLoadingElevators(true);
      try {
        const { data: { rows, pagination } } = await getSsptElevatorDetails({ ticketId, page, pageSize: limit });
        if (!isCancelled) {
          setElevatorPage({ rows, totalItems: pagination.total, totalPages: pagination.totalPages });
        }
      } catch (error) {
        console.error('Loading elevator details failed', error);
        if (!isCancelled) toast.error(t('somethingWentWrong'));
      } finally {
        if (!isCancelled) setIsLoadingElevators(false);
      }
    };
    loadElevatorDetails();
    return () => {
      isCancelled = true;
    };
  }, [ticketId, page, limit, t]);

  const elevatorColumns = SSPT_ELEVATOR_COLUMNS.map(({ labelKey, apiKey }) => ({
    key: apiKey,
    header: t(labelKey),
    sortable: false,
    render: (row) => formatFieldValue(row[apiKey]),
  }));

  const mapSsptTicket = ({ details, attachments, history }) => ({
    status: formatFieldValue(details[SSPT_DETAILS_KEYS.status]),
    // Every field the API sends except the internal ticket id, labelled with its API name
    fields: Object.entries(details)
      .filter(([apiKey]) => apiKey !== SSPT_DETAILS_KEYS.ticketId)
      .map(([apiKey, value]) => ({
      label: apiKey,
      value: formatFieldValue(value, apiKey === SSPT_DETAILS_KEYS.creationDate ? 'dateTime' : undefined, language),
    })),
    history: history.map((entry) => ({
      id: entry[SSPT_HISTORY_KEYS.historyId],
      description: t('historyFieldChange', {
        field: entry[SSPT_HISTORY_KEYS.field],
        action: entry[SSPT_HISTORY_KEYS.action],
      }),
      user: entry[SSPT_HISTORY_KEYS.user],
      changedAt: entry[SSPT_HISTORY_KEYS.date],
    })),
    sections: [
      {
        id: 'elevator-details',
        type: 'table',
        title: t('elevatorDetails'),
        icon: <StockpilingIcon />,
        columns: elevatorColumns,
        rows: elevatorPage.rows,
        rowKey: SSPT_ELEVATOR_KEYS.elevatorDetailId,
        loading: isLoadingElevators,
        pagination: {
          page,
          limit,
          totalItems: elevatorPage.totalItems,
          totalPages: elevatorPage.totalPages,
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
        documents: attachments.map((attachment) => ({
          id: attachment[SSPT_ATTACHMENT_KEYS.attachmentId],
          name: getFileName(attachment[SSPT_ATTACHMENT_KEYS.relativePath]),
        })),
      },
    ],
  });

  return <RequestDetails fetchTicketDetails={fetchSsptTicket} mapTicketDetails={mapSsptTicket} />;
};

export default SecondarySchoolRequestDetails;
