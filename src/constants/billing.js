// Column names returned by POST /billing/get-billing-details
export const BILLING_DETAILS_KEYS = {
  id: 'Id',
  ticketNumber: 'Ticket Number',
  client: 'Client',
  creationDate: 'Creation Date',
  collection: 'Collection',
  harvest: 'Harvest',
  assignedUser: 'Assigned User',
  certificationObservation: 'Certification Observation',
  buName: 'BU Name',
  billingAction: 'Billing Action',
  serviceContract: 'Service Contract',
  product: 'Product',
  status: 'Status',
};

// Column names returned by POST /billing/get-billing-history
export const BILLING_HISTORY_KEYS = {
  creationDate: 'Creation Date',
  createdBy: 'Created By',
  action: 'Action',
};

// Ticket Details fields in display order: locale key of the label → billing details column
export const BILLING_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: BILLING_DETAILS_KEYS.ticketNumber },
  { labelKey: 'client', apiKey: BILLING_DETAILS_KEYS.client },
  { labelKey: 'buName', apiKey: BILLING_DETAILS_KEYS.buName },
  { labelKey: 'creationDate', apiKey: BILLING_DETAILS_KEYS.creationDate, format: 'dateTime' },
  { labelKey: 'billingAction', apiKey: BILLING_DETAILS_KEYS.billingAction },
  { labelKey: 'collection', apiKey: BILLING_DETAILS_KEYS.collection },
  { labelKey: 'serviceContract', apiKey: BILLING_DETAILS_KEYS.serviceContract },
  { labelKey: 'harvest', apiKey: BILLING_DETAILS_KEYS.harvest },
  { labelKey: 'product', apiKey: BILLING_DETAILS_KEYS.product },
  { labelKey: 'assignedUser', apiKey: BILLING_DETAILS_KEYS.assignedUser },
  { labelKey: 'status', apiKey: BILLING_DETAILS_KEYS.status },
  { labelKey: 'certificationObservations', apiKey: BILLING_DETAILS_KEYS.certificationObservation },
];
