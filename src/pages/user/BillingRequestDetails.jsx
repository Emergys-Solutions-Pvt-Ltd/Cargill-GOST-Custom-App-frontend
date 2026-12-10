import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { getBillingDetails, getBillingHistory } from '@/config/listAPI';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { BILLING_DETAILS_KEYS, BILLING_HISTORY_KEYS, BILLING_TICKET_FIELDS } from '@/constants/billing';
import RequestDetails from './RequestDetails';

/** Loads the billing row and its history together; each API returns a list (the details list has at most one row). */
const fetchBillingTicket = async (ticketId) => {
  const [detailsResponse, historyResponse] = await Promise.all([
    getBillingDetails({ ticketId }),
    getBillingHistory({ ticketHistoryId: ticketId }),
  ]);
  return { details: detailsResponse.data[0] ?? {}, history: historyResponse.data };
};

/** Billing ticket page: Request Details fed by the billing details and billing history APIs. */
const BillingRequestDetails = () => {
  const { t, language } = useContext(LanguageContext);

  const mapBillingTicket = ({ details, history }) => ({
    status: formatFieldValue(details[BILLING_DETAILS_KEYS.status]),
    fields: BILLING_TICKET_FIELDS.map(({ labelKey, apiKey, format }) => ({
      label: t(labelKey),
      value: formatFieldValue(details[apiKey], format, language),
    })),
    history: history.map((entry, index) => ({
      id: index,
      description: entry[BILLING_HISTORY_KEYS.action],
      user: entry[BILLING_HISTORY_KEYS.createdBy],
      changedAt: entry[BILLING_HISTORY_KEYS.creationDate],
    })),
  });

  return <RequestDetails fetchTicketDetails={fetchBillingTicket} mapTicketDetails={mapBillingTicket} hasBillingHistory />;
};

export default BillingRequestDetails;
