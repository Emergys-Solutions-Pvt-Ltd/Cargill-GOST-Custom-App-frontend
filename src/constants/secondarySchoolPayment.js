// Fields of `ticket` returned by POST /secondary-school-payment/get-secondaryschoolticket-details
export const SSPT_DETAILS_KEYS = {
  ticketId: 'ticketId',
  ticketNumber: 'Ticket Number',
  abBeneficiary: 'AB Beneficiary',
  beneficiary: 'Beneficiary',
  creationDate: 'Date of Creation',
  assignedUser: 'Assigned User',
  team: 'Team',
  status: 'Status',
  paymentPriority: 'Payment Priority',
  totalDebits: 'Total Debits',
  paymentObservations: 'Payment Observations',
  liquidationObservations: 'Liquidation Observations',
  paidIds: 'Paid IDs',
  settlementId: 'Settlement ID',
  cdpObservation: 'CDP Observation',
  controlObservations: 'Control Observations',
  lastControlUser: 'Last Control User',
  lastPaidUser: 'Last Paid User',
};

// Items of `attachments` returned by the same details API
export const SSPT_ATTACHMENT_KEYS = {
  attachmentId: 'attachmentId',
  relativePath: 'relativePath',
};

// Rows returned by POST /secondary-school-payment/get-secondaryticket-history
export const SSPT_HISTORY_KEYS = {
  historyId: 'historyId',
  date: 'Date',
  user: 'User',
  field: 'Field',
  action: 'Action',
};

// Rows of `rows` returned by POST /secondary-school-payment/get-secondaryticket-elevator-details
export const SSPT_ELEVATOR_KEYS = {
  elevatorDetailId: 'elevatorDetailId',
  name: 'Name',
  elevator: 'Elevator',
  documentNumber: 'NRO Doc',
  client: 'Client',
  cuit: 'Cooked', // the backend's label for the CUIT column
  documentType: 'Document Type',
  detail: 'Detail',
  balanceDoc: 'Balance Doc',
  paymentAction: 'Payment Action',
  issueDate: 'Issue Date',
  contract: 'Contract',
  includedDocuments: 'Included Documents',
  comboBox: 'Combo Box',
  remarks: 'Remarks',
  abSeller: 'AB Seller',
  seller: 'Seller',
};

// Ticket Details fields in display order: locale key of the label → ticket field
export const SSPT_TICKET_FIELDS = [
  { labelKey: 'ticketNumber', apiKey: SSPT_DETAILS_KEYS.ticketNumber },
  { labelKey: 'abBeneficiary', apiKey: SSPT_DETAILS_KEYS.abBeneficiary },
  { labelKey: 'beneficiary', apiKey: SSPT_DETAILS_KEYS.beneficiary },
  { labelKey: 'creationDate', apiKey: SSPT_DETAILS_KEYS.creationDate, format: 'dateTime' },
  { labelKey: 'assignedUser', apiKey: SSPT_DETAILS_KEYS.assignedUser },
  { labelKey: 'team', apiKey: SSPT_DETAILS_KEYS.team },
  { labelKey: 'status', apiKey: SSPT_DETAILS_KEYS.status },
  { labelKey: 'paymentPriority', apiKey: SSPT_DETAILS_KEYS.paymentPriority },
  { labelKey: 'totalDebits', apiKey: SSPT_DETAILS_KEYS.totalDebits },
  { labelKey: 'paymentObservations', apiKey: SSPT_DETAILS_KEYS.paymentObservations },
  { labelKey: 'settlementObservations', apiKey: SSPT_DETAILS_KEYS.liquidationObservations },
  { labelKey: 'paidIds', apiKey: SSPT_DETAILS_KEYS.paidIds },
  { labelKey: 'settlementId', apiKey: SSPT_DETAILS_KEYS.settlementId },
  { labelKey: 'cdpObservation', apiKey: SSPT_DETAILS_KEYS.cdpObservation },
  { labelKey: 'controlObservations', apiKey: SSPT_DETAILS_KEYS.controlObservations },
  { labelKey: 'lastControlUser', apiKey: SSPT_DETAILS_KEYS.lastControlUser },
  { labelKey: 'lastPaymentUser', apiKey: SSPT_DETAILS_KEYS.lastPaidUser },
];

// Elevator Details table columns in display order: locale key of the header → row field
export const SSPT_ELEVATOR_COLUMNS = [
  { labelKey: 'name', apiKey: SSPT_ELEVATOR_KEYS.name },
  { labelKey: 'elevator', apiKey: SSPT_ELEVATOR_KEYS.elevator },
  { labelKey: 'documentNumber', apiKey: SSPT_ELEVATOR_KEYS.documentNumber },
  { labelKey: 'client', apiKey: SSPT_ELEVATOR_KEYS.client },
  { labelKey: 'cuit', apiKey: SSPT_ELEVATOR_KEYS.cuit },
  { labelKey: 'documentType', apiKey: SSPT_ELEVATOR_KEYS.documentType },
  { labelKey: 'detail', apiKey: SSPT_ELEVATOR_KEYS.detail },
  { labelKey: 'balanceDoc', apiKey: SSPT_ELEVATOR_KEYS.balanceDoc },
  { labelKey: 'paymentActionLabel', apiKey: SSPT_ELEVATOR_KEYS.paymentAction },
  { labelKey: 'issueDate', apiKey: SSPT_ELEVATOR_KEYS.issueDate },
  { labelKey: 'contract', apiKey: SSPT_ELEVATOR_KEYS.contract },
  { labelKey: 'includedDocuments', apiKey: SSPT_ELEVATOR_KEYS.includedDocuments },
  { labelKey: 'comboBox', apiKey: SSPT_ELEVATOR_KEYS.comboBox },
  { labelKey: 'remarks', apiKey: SSPT_ELEVATOR_KEYS.remarks },
  { labelKey: 'abSeller', apiKey: SSPT_ELEVATOR_KEYS.abSeller },
  { labelKey: 'seller', apiKey: SSPT_ELEVATOR_KEYS.seller },
];
