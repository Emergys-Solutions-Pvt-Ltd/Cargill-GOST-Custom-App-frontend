// Fields of `lsgDetails` returned by POST /lsg/get-lsg-details
export const LSG_DETAILS_KEYS = {
  lsgId: 'lsgId',
  ticketNumber: 'Ticket Number',
  assignedEquipment: 'Assigned Equipment',
  client: 'Client', // farmer ID; also the FarmerId for the bank accounts API
  buName: 'BU Name',
  abNumber: 'AB Number',
  creationDate: 'Creation Date',
  brokerName: 'Broker Name',
  countryStation: 'Country Station',
  assignedUser: 'Assigned User',
  status: 'Status',
  buObservation: 'BU Observation',
  certificationObservation: 'Certification Observation',
  settlementObservation: 'Settlement Observation',
  paymentObservation: 'Payment Observation',
  settlementControlObservation: 'Settlement Control Observation',
  paymentControlObservation: 'Payment Control Observation',
};

// Rows returned by POST /lsg/get-lsg-history
export const LSG_HISTORY_KEYS = {
  historyId: 'historyId',
  action: 'action',
  createdBy: 'createdByName',
  createdDate: 'createdDate',
};

// Rows of `stockpilling` returned by POST /lsg/get-lsg-stockpilling
export const LSG_STOCKPILING_KEYS = {
  lineId: 'lineId',
  stockpiling: 'Stockpiling',
  consignee: 'Consignee',
  documentNumber: 'Document Number',
  loadType: 'Load Type',
  paymentSettlementAction: 'Payment/Settlement Action',
};

// Fields returned by POST /lsg/get-lsg-farmer-bank-accounts (the backend returns slot 1 only for now)
export const LSG_BANK_ACCOUNT_KEYS = {
  bankAccount: 'Bank Account 1',
  quantity: 'Quantity 1',
  paymentDetail: 'Payment Detail 1',
};

// Ticket Details fields in display order: locale key of the label → lsgDetails field.
// The entry without `apiKey` is the Customer Bank Accounts link that opens the bank accounts pop-up.
export const LSG_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: LSG_DETAILS_KEYS.ticketNumber },
  { labelKey: 'assignedEquipment', apiKey: LSG_DETAILS_KEYS.assignedEquipment },
  { labelKey: 'client', apiKey: LSG_DETAILS_KEYS.client },
  { labelKey: 'buName', apiKey: LSG_DETAILS_KEYS.buName },
  { labelKey: 'abNumber', apiKey: LSG_DETAILS_KEYS.abNumber },
  { labelKey: 'creationDate', apiKey: LSG_DETAILS_KEYS.creationDate, format: 'date' },
  { labelKey: 'brokerName', apiKey: LSG_DETAILS_KEYS.brokerName },
  { labelKey: 'countryStation', apiKey: LSG_DETAILS_KEYS.countryStation },
  { labelKey: 'customerBankAccounts' },
  { labelKey: 'assignedUser', apiKey: LSG_DETAILS_KEYS.assignedUser },
  { labelKey: 'status', apiKey: LSG_DETAILS_KEYS.status },
  { labelKey: 'buObservations', apiKey: LSG_DETAILS_KEYS.buObservation },
  { labelKey: 'certificationObservations', apiKey: LSG_DETAILS_KEYS.certificationObservation },
  { labelKey: 'settlementObservations', apiKey: LSG_DETAILS_KEYS.settlementObservation },
  { labelKey: 'paymentObservations', apiKey: LSG_DETAILS_KEYS.paymentObservation },
  { labelKey: 'settlementControlObservation', apiKey: LSG_DETAILS_KEYS.settlementControlObservation },
  { labelKey: 'paymentControlObservation', apiKey: LSG_DETAILS_KEYS.paymentControlObservation },
];
