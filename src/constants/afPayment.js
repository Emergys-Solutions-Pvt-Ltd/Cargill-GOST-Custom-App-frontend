// Ticket Details fields in display order: locale key of the label → field returned by POST /af-payment/get-ticket-details.
// The entry without `apiKey` is the Customer Bank Accounts link that opens the bank account pop-up.
export const AF_PAYMENT_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: 'ticketNumber' },
  { labelKey: 'assignedEquipment', apiKey: 'assignedEquipment' },
  { labelKey: 'client', apiKey: 'client' },
  { labelKey: 'buName', apiKey: 'buName' },
  { labelKey: 'abNumber', apiKey: 'abNumber' },
  { labelKey: 'creationDate', apiKey: 'creationDate', format: 'date' },
  { labelKey: 'countryStation', apiKey: 'countryStation' },
  { labelKey: 'customerBankAccounts' },
  { labelKey: 'assignedUser', apiKey: 'assignedUser' },
  { labelKey: 'status', apiKey: 'status' },
  { labelKey: 'buObservations', apiKey: 'buObservation' },
  { labelKey: 'paymentObservations', apiKey: 'paymentObservation' },
  { labelKey: 'paymentControlObservation', apiKey: 'paymentControlObservation' },
];

// Stockpiling columns in display order: locale key of the header → row field returned by POST /af-payment/get-stockpiling-details
export const AF_PAYMENT_STOCKPILING_COLUMNS = [
  { labelKey: 'stockpiling', apiKey: 'stockpiling' },
  { labelKey: 'documentNumber', apiKey: 'documentNumber' },
  { labelKey: 'typeOfAdvance', apiKey: 'typeOfAdvance' },
  { labelKey: 'ticketValidation', apiKey: 'ticketValidation' },
  { labelKey: 'action', apiKey: 'action' },
  { labelKey: 'paymentPriority', apiKey: 'paymentPriority' },
];

// Bank account pop-up columns in display order: locale key of the header → row field returned by POST /af-payment/get-bank-account-details
export const AF_PAYMENT_BANK_ACCOUNT_COLUMNS = [
  { labelKey: 'bankAccountN', apiKey: 'bankAccount' },
  { labelKey: 'quantity', apiKey: 'quantity' },
  { labelKey: 'paymentDetailN', apiKey: 'paymentDetail' },
];
