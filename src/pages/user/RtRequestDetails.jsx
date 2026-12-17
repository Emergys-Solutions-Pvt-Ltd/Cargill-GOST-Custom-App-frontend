import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { getRtDetails, getRtHistory } from '@/config/listAPI';
import { RT_TICKET_FIELDS } from '@/constants/rt';
import { useTicketMappers } from '@/hooks/useTicketMappers';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { AttachFileIcon } from '@/components/icons';
import RequestDetails from './RequestDetails';

/** Loads the RT ticket details and history together. */
const fetchRtTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getRtDetails({ ticketId }),
    getRtHistory({ ticketId }),
  ]);
  return { ...detailsResponse.data, history: historyResponse.data.history };
};

/** RT ticket page: Request Details with attachments. */
const RtRequestDetails = () => {
  const { t } = useContext(LanguageContext);
  const { toFields, toHistory, toDocuments } = useTicketMappers();

  const mapRtTicket = ({ ticketDetails, attachmentDetails, history }) => ({
    status: formatFieldValue(ticketDetails.status),
    fields: toFields(RT_TICKET_FIELDS, ticketDetails),
    history: toHistory(history),
    sections: [
      {
        id: 'attachments',
        type: 'documents',
        title: t('attachment'),
        icon: <AttachFileIcon />,
        documents: toDocuments(attachmentDetails),
      },
    ],
  });

  return <RequestDetails fetchTicketDetails={fetchRtTicket} mapTicketDetails={mapRtTicket} />;
};

export default RtRequestDetails;
