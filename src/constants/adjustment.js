// Ticket Details fields in display order: locale key of the label → field returned by POST /adjustment/get-ticket-details.
// The entry without `apiKey` is the Customer Bank Accounts link that opens the bank account pop-up.
export const ADJUSTMENT_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: 'ticketNumber' },
  { labelKey: 'client', apiKey: 'client' },
  { labelKey: 'abNumber', apiKey: 'abNumber' },
  { labelKey: 'broker', apiKey: 'broker' },
  { labelKey: 'collection', apiKey: 'collection' },
  { labelKey: 'relatedDocument', apiKey: 'relatedDocument' },
  { labelKey: 'relatedDocumentNumber', apiKey: 'relatedDocumentNumber' },
  { labelKey: 'adjustmentInstrument', apiKey: 'adjustmentInstrument' },
  { labelKey: 'adjustmentConcept', apiKey: 'adjustmentConcept' },
  { labelKey: 'adjustmentNumber', apiKey: 'adjustmentNumber' },
  { labelKey: 'adjustmentReason', apiKey: 'adjustmentReason' },
  { labelKey: 'currency', apiKey: 'currency' },
  { labelKey: 'rate', apiKey: 'rate' },
  { labelKey: 'total', apiKey: 'total' },
  { labelKey: 'adjustedTons', apiKey: 'adjustedTons' },
  { labelKey: 'product', apiKey: 'product' },
  { labelKey: 'harvest', apiKey: 'harvest' },
  { labelKey: 'collectorProducer', apiKey: 'collectorProducer' },
  { labelKey: 'requestingSalesRepresentative', apiKey: 'requestingSalesRepresentative' },
  { labelKey: 'paymentSettlementAction', apiKey: 'settlementPaymentAction' },
  { labelKey: 'customerBankAccounts' },
  { labelKey: 'creationDate', apiKey: 'creationDate', format: 'dateTime' },
  { labelKey: 'assignedEquipment', apiKey: 'assignedEquipment' },
  { labelKey: 'assignedUser', apiKey: 'assignedUser' },
  { labelKey: 'status', apiKey: 'status' },
  { labelKey: 'requestedBuUser', apiKey: 'requestedBuUser' },
  { labelKey: 'observations', apiKey: 'observations' },
  { labelKey: 'paymentReviews', apiKey: 'paymentReviews' },
  { labelKey: 'certificationComment', apiKey: 'certificationComment' },
  { labelKey: 'paymentControlComments', apiKey: 'paymentControlComments' },
  { labelKey: 'lastCertificationUser', apiKey: 'lastCertificationUser' },
  { labelKey: 'lastPaymentUser', apiKey: 'lastPaymentUser' },
  { labelKey: 'lastPaymentControlUser', apiKey: 'lastPaymentControlUser' },
];

// Country Details columns in display order: locale key of the header → row field returned by POST /adjustment/get-country-details
export const ADJUSTMENT_COUNTRY_COLUMNS = [
  { labelKey: 'countryStation', apiKey: 'countryStation' },
  { labelKey: 'documentNumber', apiKey: 'documentNumber' },
  { labelKey: 'cuit', apiKey: 'taxId' },
  { labelKey: 'documentType', apiKey: 'documentType' },
  { labelKey: 'detail', apiKey: 'detail' },
  { labelKey: 'balanceDoc', apiKey: 'balanceDocument' },
  { labelKey: 'product', apiKey: 'product' },
  { labelKey: 'paymentActionLabel', apiKey: 'paymentAction' },
  { labelKey: 'status', apiKey: 'status' },
  { labelKey: 'excuseInterest', apiKey: 'excuseInterest', format: 'check' },
  { labelKey: 'readjustment', apiKey: 'readjustment', format: 'check' },
  { labelKey: 'documentDate', apiKey: 'documentDate', format: 'date' },
  { labelKey: 'maturityDoc', apiKey: 'maturityDate', format: 'date' },
  { labelKey: 'daysDelay', apiKey: 'daysDelay' },
];

// Bank account pop-up columns in display order: locale key of the header → row field returned by POST /adjustment/get-bank-account-details
export const ADJUSTMENT_BANK_ACCOUNT_COLUMNS = [
  { labelKey: 'bankAccountN', apiKey: 'bankAccount' },
  { labelKey: 'amount', apiKey: 'amount' },
  { labelKey: 'paymentDetailN', apiKey: 'paymentDetail' },
];
