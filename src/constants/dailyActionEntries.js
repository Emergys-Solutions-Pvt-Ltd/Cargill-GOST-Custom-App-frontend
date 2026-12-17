// Ticket Details fields in display order: locale key of the label → field returned by POST /daily-action-entries/get-ticket-details
export const DAILY_ACTION_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: 'Ticket Number' },
  { labelKey: 'subsidiary', apiKey: 'Subsidiary' },
  { labelKey: 'farmerName', apiKey: 'Farmer Name' },
  { labelKey: 'status', apiKey: 'Status' },
  { labelKey: 'date', apiKey: 'Date', format: 'date' },
  { labelKey: 'team', apiKey: 'Team' },
  { labelKey: 'assignedUser', apiKey: 'Assigned User' },
  { labelKey: 'existingTicket', apiKey: 'Existing Ticket' },
  { labelKey: 'certificationObservations', apiKey: 'Certification Observations' },
  { labelKey: 'settlementObservations', apiKey: 'Settlement Observations' },
  { labelKey: 'controlObservations', apiKey: 'Control Observations' },
  { labelKey: 'paymentObservations', apiKey: 'Payment Observations' },
  { labelKey: 'buObservations', apiKey: 'BU Observations' },
  { labelKey: 'paymentControlObservation', apiKey: 'Payment Control Observation' },
  { labelKey: 'lastAssignedUser', apiKey: 'Last Assigned User' },
  { labelKey: 'lastBuUser', apiKey: 'Last BU User' },
  { labelKey: 'lastCertificationUser', apiKey: 'Last Certification User' },
  { labelKey: 'lastSettlementUser', apiKey: 'Last Settlement User' },
  { labelKey: 'lastControlUser', apiKey: 'Last Control User' },
  { labelKey: 'lastPaymentUser', apiKey: 'Last Payment User' },
  { labelKey: 'lastPaymentControlUser', apiKey: 'Last Payment Control User' },
  { labelKey: 'approvalSubmittedOn', apiKey: 'Approval Submitted On', format: 'date' },
];

// Authorizations Sales Outstanding columns in display order: locale key of the header → row field returned by POST /daily-action-entries/get-authorization-sales-outstanding
export const AUTHORIZATION_SALES_COLUMNS = [
  { labelKey: 'salesNumber', apiKey: 'Sales Number' },
  { labelKey: 'salesType', apiKey: 'Sales Type' },
  { labelKey: 'slipNumber', apiKey: 'SLIP Number' },
  { labelKey: 'product', apiKey: 'Product' },
  { labelKey: 'peakYear', apiKey: 'Peak Year' },
  { labelKey: 'salesPrice', apiKey: 'Sales Price' },
  { labelKey: 'tonsPendingToSettle', apiKey: 'Tons Pending to Settle' },
  { labelKey: 'availableTons', apiKey: 'Available Tons' },
  { labelKey: 'tonsToBeSettled', apiKey: 'Tons to be Settled' },
  { labelKey: 'settlementAction', apiKey: 'Settlement Action' },
  { labelKey: 'paymentAction', apiKey: 'Payment Action' },
  { labelKey: 'priorityPayment', apiKey: 'Priority Payment' },
];

// Balance Producer columns in display order: locale key of the header → row field returned by POST /daily-action-entries/get-balance-producer
export const BALANCE_PRODUCER_COLUMNS = [
  { labelKey: 'documentNumber', apiKey: 'Doc Number' },
  { labelKey: 'subsidiary', apiKey: 'Subsidiary' },
  { labelKey: 'documentType', apiKey: 'Doc Type' },
  { labelKey: 'balance', apiKey: 'Balance' },
  { labelKey: 'state', apiKey: 'State' },
  { labelKey: 'detail', apiKey: 'Detail' },
  { labelKey: 'billingType', apiKey: 'Billing Type' },
  { labelKey: 'product', apiKey: 'Product' },
  { labelKey: 'peakYear', apiKey: 'Peak Year' },
  { labelKey: 'action', apiKey: 'Action' },
  { labelKey: 'settlementExchangeValue', apiKey: 'Settlement Exchange Value' },
  { labelKey: 'paymentValueToApply', apiKey: 'Payment Value To Apply' },
  { labelKey: 'excuseInterest', apiKey: 'Excuse interest', format: 'check' },
  { labelKey: 'readjustment', apiKey: 'Readjust', format: 'check' },
];

// Columns shared by Services Pending Bill and Bill Pending Freights; both APIs return the same row fields
export const PENDING_CERTIFICATE_COLUMNS = [
  { labelKey: 'subsidiary', apiKey: 'Subsidiary' },
  { labelKey: 'certificateCpg', apiKey: 'Certificate (CPG)' },
  { labelKey: 'receiptType', apiKey: 'Receipt Type' },
  { labelKey: 'grain', apiKey: 'Grain' },
  { labelKey: 'peakYear', apiKey: 'Peak Year' },
  { labelKey: 'kgsCertificated', apiKey: 'Kgs Certificated' },
  { labelKey: 'checkIn', apiKey: 'Check In' },
  { labelKey: 'exchange', apiKey: 'Exchange' },
];

// Unsold Stocks columns in display order: locale key of the header → row field returned by POST /daily-action-entries/get-unsold-stocks
export const UNSOLD_STOCK_COLUMNS = [
  { labelKey: 'elevator', apiKey: 'Elevator' },
  { labelKey: 'product', apiKey: 'Product' },
  { labelKey: 'subtype', apiKey: 'Subtype' },
  { labelKey: 'peakYear', apiKey: 'Peak Year' },
  { labelKey: 'kilosCertified', apiKey: 'Kilos Cert' },
];
