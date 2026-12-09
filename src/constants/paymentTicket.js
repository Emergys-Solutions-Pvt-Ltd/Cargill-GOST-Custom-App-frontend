// Fields of `ticketDetails` returned by POST /payment-tickets/get-details
export const PAYMENT_TICKET_DETAILS_KEYS = {
  id: 'id',
  ticketNumber: 'Ticket Number',
  team: 'Team',
  client: 'Client',
  status: 'Status',
  createdDate: 'Created Date',
  paymentPriority: 'Payment Priority',
  assignedUser: 'Assigned User',
  buObservation: 'BU Observation',
  settlementObservation: 'Settlement Observation',
  controlObservation: 'Control Observation',
  paymentObservation: 'Payment Observation',
  paymentControlObservation: 'Payment Control Observation',
  approvalType: 'Approval Type',
  approverComments: "Approver's Comments",
  approvalSubmittedOn: 'Approval Submitted On',
  remedyforceTicketNumber: 'Remedyforce Ticket Number',
  requestedBuUser: 'Requested BU User',
  lastSettlementUser: 'Last Settlement User',
  lastControlUser: 'Last Control User',
  lastPaymentUser: 'Last Payment User',
  lastPaymentControlUser: 'Last Payment Control User',
};

// Items of `attachments` returned by the same details API
export const PAYMENT_TICKET_ATTACHMENT_KEYS = {
  attachmentId: 'attachmentId',
  relativePath: 'relativePath',
};

// Rows returned by POST /payment-tickets/get-history-details (no id field; newest first)
export const PAYMENT_TICKET_HISTORY_KEYS = {
  createdDate: 'Created Date',
  createdBy: 'Created By',
  action: 'Action',
};

// Rows of `countryDetails` returned by POST /payment-tickets/get-country-details
export const COUNTRY_DETAILS_KEYS = {
  id: 'id', // also the pendingPaymentId for the pending payment details API
  countryStation: 'Country Station',
  documentNumber: 'Nro Doc',
  client: 'Client',
  cuit: 'CUIT',
  documentType: 'Doc Type',
  detail: 'Detail',
  balanceDoc: 'Balance Doc',
  product: 'Product',
  paymentAction: 'Payment Action',
  state: 'State',
  excuseInterest: 'Excuse interest',
  readjustment: 'Readjustment',
  documentDate: 'Doc Date',
  maturityDoc: 'Maturity Doc',
  daysDelay: 'Days Delay',
};

// Fields returned by POST /payment-ticket/get-pending-payment-details; bank slots are numbered 1-15
export const PENDING_PAYMENT_KEYS = {
  daysDelay: 'Days Delay',
  harvest: 'Harvest',
  transmitter: 'Transmitter',
  detail: 'Detail',
  billingType: 'Billing Type',
  createdDate: 'Created Date',
  aging: 'Aging',
  aging2: 'Aging 2',
  bankAccount: number => `Bank Account ${number}`,
  quantity: number => `Quantity ${number}`,
  paymentDetail: number => `Payment Detail ${number}`,
};

// Ticket Details fields in display order: locale key of the label → ticketDetails field
export const PAYMENT_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: PAYMENT_TICKET_DETAILS_KEYS.ticketNumber },
  { labelKey: 'client', apiKey: PAYMENT_TICKET_DETAILS_KEYS.client },
  { labelKey: 'team', apiKey: PAYMENT_TICKET_DETAILS_KEYS.team },
  { labelKey: 'status', apiKey: PAYMENT_TICKET_DETAILS_KEYS.status },
  { labelKey: 'createdDate', apiKey: PAYMENT_TICKET_DETAILS_KEYS.createdDate },
  { labelKey: 'paymentPriority', apiKey: PAYMENT_TICKET_DETAILS_KEYS.paymentPriority },
  { labelKey: 'assignedUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.assignedUser },
  { labelKey: 'remedyforceTicketNumber', apiKey: PAYMENT_TICKET_DETAILS_KEYS.remedyforceTicketNumber },
  { labelKey: 'buObservations', apiKey: PAYMENT_TICKET_DETAILS_KEYS.buObservation },
  { labelKey: 'settlementObservations', apiKey: PAYMENT_TICKET_DETAILS_KEYS.settlementObservation },
  { labelKey: 'controlObservations', apiKey: PAYMENT_TICKET_DETAILS_KEYS.controlObservation },
  { labelKey: 'paymentObservations', apiKey: PAYMENT_TICKET_DETAILS_KEYS.paymentObservation },
  { labelKey: 'paymentControlObservation', apiKey: PAYMENT_TICKET_DETAILS_KEYS.paymentControlObservation },
  { labelKey: 'approvalType', apiKey: PAYMENT_TICKET_DETAILS_KEYS.approvalType },
  { labelKey: 'approverComments', apiKey: PAYMENT_TICKET_DETAILS_KEYS.approverComments },
  { labelKey: 'approvalSubmittedOn', apiKey: PAYMENT_TICKET_DETAILS_KEYS.approvalSubmittedOn },
  { labelKey: 'requestedBuUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.requestedBuUser },
  { labelKey: 'lastSettlementUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.lastSettlementUser },
  { labelKey: 'lastControlUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.lastControlUser },
  { labelKey: 'lastPaymentUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.lastPaymentUser },
  { labelKey: 'lastPaymentControlUser', apiKey: PAYMENT_TICKET_DETAILS_KEYS.lastPaymentControlUser },
];

// Country Details columns in display order: locale key of the header → row field.
// `type` 'link' opens the Pending Payment pop-up for the row; 'check' shows a tick for true.
export const COUNTRY_DETAILS_COLUMNS = [
  { labelKey: 'countryStation', apiKey: COUNTRY_DETAILS_KEYS.countryStation, type: 'link' },
  { labelKey: 'documentNumber', apiKey: COUNTRY_DETAILS_KEYS.documentNumber },
  { labelKey: 'client', apiKey: COUNTRY_DETAILS_KEYS.client },
  { labelKey: 'cuit', apiKey: COUNTRY_DETAILS_KEYS.cuit },
  { labelKey: 'documentType', apiKey: COUNTRY_DETAILS_KEYS.documentType },
  { labelKey: 'detail', apiKey: COUNTRY_DETAILS_KEYS.detail },
  { labelKey: 'balanceDoc', apiKey: COUNTRY_DETAILS_KEYS.balanceDoc },
  { labelKey: 'product', apiKey: COUNTRY_DETAILS_KEYS.product },
  { labelKey: 'paymentActionLabel', apiKey: COUNTRY_DETAILS_KEYS.paymentAction },
  { labelKey: 'state', apiKey: COUNTRY_DETAILS_KEYS.state },
  { labelKey: 'excuseInterest', apiKey: COUNTRY_DETAILS_KEYS.excuseInterest, type: 'check' },
  { labelKey: 'readjustment', apiKey: COUNTRY_DETAILS_KEYS.readjustment, type: 'check' },
  { labelKey: 'documentDate', apiKey: COUNTRY_DETAILS_KEYS.documentDate },
  { labelKey: 'maturityDoc', apiKey: COUNTRY_DETAILS_KEYS.maturityDoc },
  { labelKey: 'daysDelay', apiKey: COUNTRY_DETAILS_KEYS.daysDelay },
];

// Pending Payment pop-up fields in display order: locale key of the label → field
export const PENDING_PAYMENT_FIELDS = [
  { labelKey: 'daysDelay', apiKey: PENDING_PAYMENT_KEYS.daysDelay },
  { labelKey: 'harvest', apiKey: PENDING_PAYMENT_KEYS.harvest },
  { labelKey: 'transmitter', apiKey: PENDING_PAYMENT_KEYS.transmitter },
  { labelKey: 'detail', apiKey: PENDING_PAYMENT_KEYS.detail },
  { labelKey: 'billingType', apiKey: PENDING_PAYMENT_KEYS.billingType },
  { labelKey: 'createdDate', apiKey: PENDING_PAYMENT_KEYS.createdDate },
  { labelKey: 'aging', apiKey: PENDING_PAYMENT_KEYS.aging },
  { labelKey: 'aging2', apiKey: PENDING_PAYMENT_KEYS.aging2 },
];

// Bank account slots shown in the pop-up (the design shows 3 of the 15 the API returns)
const PENDING_PAYMENT_BANK_SLOTS = [1, 2, 3];

// One row per slot: bank account, amount and payment detail; `number` fills "{number}" in the label
export const PENDING_PAYMENT_BANK_FIELDS = PENDING_PAYMENT_BANK_SLOTS.flatMap(number => [
  { labelKey: 'bankAccountNumbered', number, apiKey: PENDING_PAYMENT_KEYS.bankAccount(number) },
  { labelKey: 'amountNumbered', number, apiKey: PENDING_PAYMENT_KEYS.quantity(number) },
  { labelKey: 'paymentDetailNumbered', number, apiKey: PENDING_PAYMENT_KEYS.paymentDetail(number) },
]);
