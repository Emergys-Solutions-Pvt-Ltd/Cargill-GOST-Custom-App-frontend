/**
 * Screens of every ticket module, transcribed from the CBS GO screenshots
 * (Grain Origination Settlement Tool (GOST).docx).
 *
 * Field sources:
 *   { t: 'producerName' }  a ticket column from the API (id, producerName, producerTaxId, branch, team,
 *                          status, assignedUser, ticketDate, createdAt, product, campaign)
 *   { d: 'buObservation' } a key of ticket.details (app.tickets.details)
 * Field types: text (default), textarea (observation box), status, history (View History link),
 *   bankAccounts (Farmer Bank Accounts pop-up), attachment (file name linked to the ticket's attachment).
 * Section columns read line.data[key]; types: check (checkbox), attachment.
 * Labels: en / es (the UI language picks one).
 */

const f = (en, es, src, type) => ({ en, es: es ?? en, ...src, type });

// ---- Shared columns ----
const col = (key, en, es, type) => ({ key, en, es: es ?? en, type });

const PRODUCER_DOCUMENT_COLUMNS = [
  col('countryStation', 'Country Station'),
  col('docNumber', 'Nro Doc'),
  col('client', 'Client', 'Cliente'),
  col('cuit', 'CUIT'),
  col('docType', 'Doc Type'),
  col('detail', 'Detail', 'Detalle'),
  col('balanceDoc', 'Balance Doc'),
  col('product', 'Product', 'Producto'),
  col('paymentAction', 'Payment Action', 'Acción de Pago'),
  col('state', 'State', 'Estado'),
  col('excuseInterest', 'Excuse Interest', 'Excusar Interés', 'check'),
  col('readjustment', 'Readjustment', 'Reajuste', 'check'),
  col('docDate', 'Doc Date', 'Fecha Doc'),
  col('maturityDoc', 'Maturity Doc', 'Vencimiento Doc'),
  col('daysDelay', 'Days Delay', 'Días Atraso')
];

const CERTIFICATE_COLUMNS = [
  col('subsidiary', 'Subsidiary', 'Filial'),
  col('certificate', 'Certificate (CPG)', 'Certificado (CPG)'),
  col('receiptType', 'Receipt Type', 'Tipo de Recibo'),
  col('grain', 'Grain', 'Grano'),
  col('peakYear', 'Peak Year', 'Cosecha'),
  col('kgsCertificated', 'Kgs Certificated', 'Kgs Certificados'),
  col('checkIn', 'Check In'),
  col('exchange', 'Exchange', 'Canje')
];

const STD_LIST_TAIL = [
  { key: 'team', en: 'Assigned Team', es: 'Equipo Asignado', t: 'team' },
  { key: 'assignedUser', en: 'Assigned User', es: 'Usuario Asignado', t: 'assignedUser' },
  { key: 'status', en: 'State', es: 'Estado', t: 'status' },
  { key: 'createdAt', en: 'Creation Date', es: 'Fecha de Creación', t: 'createdAt' }
];

const ATTACH = { key: 'attachFile', en: 'Attach File', es: 'Adjuntar archivo', attachments: true };

export const MODULES = [
  {
    id: 'DAT', name: 'Daily Action Ticket', nameKey: 'moduleDAT', historyTitle: 'STL Daily Action Ticket',
    listColumns: [
      { key: 'id', en: 'Ticket number', es: 'Número de Ticket', t: 'id' },
      { key: 'branch', en: 'Subsidiary', es: 'Filial', t: 'branch' },
      { key: 'producerName', en: 'Producer', es: 'Productor', t: 'producerName' },
      { key: 'ticketDate', en: 'Date', es: 'Fecha', t: 'ticketDate' },
      { key: 'status', en: 'State', es: 'Estado', t: 'status' },
      { key: 'team', en: 'Equipment', es: 'Equipo', t: 'team' },
      { key: 'assignedUser', en: 'Assigned User', es: 'Usuario Asignado', t: 'assignedUser' }
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), f('Subsidiary', 'Filial', { t: 'branch' })],
      [f('Farmer Name', 'Productor', { t: 'producerName' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('AB Client', 'AB Cliente', { t: 'producerTaxId' }), null],
      [f('Date', 'Fecha', { t: 'ticketDate' }), f('Team', 'Equipo', { t: 'team' })],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), f('Existing Ticket', 'Ticket Existente', { d: 'existingTicket' })],
      [f('Certification Observations', 'Observaciones de Certificación', { d: 'certificationObservations' }, 'textarea'),
        f('Settlement Observations', 'Observaciones de Liquidación', { d: 'settlementObservations' }, 'textarea')],
      [f('Control Observations', 'Observaciones de Control', { d: 'controlObservations' }, 'textarea'),
        f('Payment Observations', 'Observaciones de Pago', { d: 'paymentObservations' }, 'textarea')],
      [f('BU Observations', 'Observaciones de BU', { d: 'buObservations' }),
        f('Payment Control Observation', 'Observación de Control de Pago', { d: 'paymentControlObservation' }, 'textarea')],
      [f('Last Assigned User', 'Último Usuario Asignado', { d: 'lastAssignedUser' }), f('Last BU User', 'Último Usuario de BU', { d: 'lastBuUser' })],
      [f('Last Certification User', 'Último Usuario de Certificación', { d: 'lastCertificationUser' }),
        f('Last Settlement User', 'Último Usuario de Liquidación', { d: 'lastSettlementUser' })],
      [f('Last Control User', 'Último Usuario de Control', { d: 'lastControlUser' }), f('Last Payment User', 'Último Usuario de Pago', { d: 'lastPaymentUser' })],
      [f('Last Payment Control User', 'Último Usuario de Control de Pago', { d: 'lastPaymentControlUser' }), null],
      [f('Approval Submitted On', 'Aprobación Enviada el', { d: 'approvalSubmittedOn' }), f('Approver Comments', 'Comentarios del Aprobador', { d: 'approverComments' })],
      [f('Show History', 'Mostrar Historial', {}, 'history'), null]
    ],
    sections: [
      {
        key: 'authorizationsSalesOutstanding', en: 'Authorizations Sales Outstanding', es: 'Autorizaciones de Ventas Pendientes',
        controls: 'settleByAmount', rowModal: 'authorization',
        columns: [
          col('salesNumber', 'Sales Number', 'Número de Venta'),
          col('salesType', 'Sales Type', 'Tipo de Venta'),
          col('slipNumber', 'SLIP Number', 'Número de Boleto'),
          col('product', 'Product', 'Producto'),
          col('peakYear', 'Peak Year', 'Cosecha'),
          col('salesPrice', 'Sales Price', 'Precio de Venta'),
          col('tonsPendingToSettle', 'Tons Pending to Settle', 'Toneladas Pendientes de Liquidar'),
          col('availableTons', 'Available Tons', 'Toneladas Disponibles'),
          col('tonsToBeSettled', 'Tons to be Settled', 'Toneladas a Liquidar'),
          col('settlementAction', 'Settlement Action', 'Acción de Liquidación'),
          col('paymentAction', 'Payment Action', 'Acción de Pago'),
          col('priorityPayment', 'Priority Payment', 'Prioridad de Pago')
        ]
      },
      {
        key: 'balanceProducer', en: 'Balance Producer', es: 'Saldo del Productor',
        columns: [
          col('docNumber', 'Doc Number', 'Número de Doc'),
          col('subsidiary', 'Subsidiary', 'Filial'),
          col('docType', 'Doc Type', 'Tipo de Doc'),
          col('balance', 'Balance', 'Saldo'),
          col('state', 'State', 'Estado'),
          col('detail', 'Detail', 'Detalle'),
          col('billingType', 'Billing Type', 'Tipo de Facturación'),
          col('product', 'Product', 'Producto'),
          col('peakYear', 'Peak Year', 'Cosecha'),
          col('action', 'Action', 'Acción'),
          col('settlementExchangeValue', 'Settlement Exchange Value', 'Valor de Canje a Liquidar'),
          col('paymentValueToApply', 'Payment Value To Apply', 'Valor de Pago a Aplicar'),
          col('excuseInterest', 'Excuse Interest', 'Excusar Interés', 'check'),
          col('readjustment', 'Readjustment', 'Reajuste', 'check')
        ]
      },
      { key: 'servicesPendingBill', en: 'Services Pending Bill', es: 'Servicios Pendientes de Facturar', columns: CERTIFICATE_COLUMNS },
      { key: 'billPendingFreights', en: 'Bill Pending Freights', es: 'Fletes Pendientes de Facturar', columns: CERTIFICATE_COLUMNS },
      {
        key: 'unsoldStocks', en: 'Unsold Stocks', es: 'Stocks sin Vender',
        columns: [
          col('elevator', 'Elevator', 'Acopio'),
          col('product', 'Product', 'Producto'),
          col('subtype', 'Subtype', 'Subtipo'),
          col('peakYear', 'Peak Year', 'Cosecha'),
          col('kilosCert', 'Kilos Cert', 'Kilos Cert.')
        ]
      },
      ATTACH
    ]
  },
  {
    id: 'SSPT', name: 'Secondary School Payment Ticket', nameKey: 'moduleSSPT', historyTitle: 'STL Pendiente Secundaria',
    listColumns: [
      { key: 'id', en: 'Ticket Number', es: 'Número de Ticket', t: 'id' },
      { key: 'corridor', en: 'Corridor', es: 'Corredor', d: 'corridor' },
      { key: 'producerName', en: 'Beneficiary', es: 'Beneficiario', t: 'producerName' },
      { key: 'ticketDate', en: 'Date', es: 'Fecha', t: 'ticketDate' },
      { key: 'status', en: 'State', es: 'Estado', t: 'status' },
      { key: 'team', en: 'Equipment', es: 'Equipo', t: 'team' },
      { key: 'assignedUser', en: 'Assigned user', es: 'Usuario Asignado', t: 'assignedUser' }
    ],
    detailRows: [
      [f('Ticket Number', 'Numero de Ticket', { t: 'id' }), f('Team', 'Equipo', { t: 'team' })],
      [f('AB Beneficiary', 'AB Beneficiario', { t: 'producerTaxId' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('Beneficiary', 'Beneficiario', { t: 'producerName' }), null],
      [f('Created Date', 'Fecha de creación', { t: 'ticketDate' }), f('Payment Priority', 'Prioridad de Pago', { d: 'paymentPriority' })],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), f('Total Credits', 'Total Créditos', { d: 'totalCredits' })],
      [null, f('Total Debits', 'Total Débitos', { d: 'totalDebits' })],
      [f('Payment Observation', 'Observación de Pago', { d: 'paymentObservation' }, 'textarea'),
        f('Settlement Observations', 'Observaciones de Liquidación', { d: 'settlementObservations' }, 'textarea')],
      [f('Payment IDs', 'ID pagos', { d: 'paymentIds' }, 'textarea'), f('Settlement ID', 'ID liquidación', { d: 'settlementId' }, 'textarea')],
      [f('CDP Observation', 'Observación de CDP', { d: 'cdpObservation' }, 'textarea'),
        f('Control Observations', 'Observaciones de control', { d: 'controlObservations' }, 'textarea')],
      [f('Approver Comment', 'Comentario del Aprobador', { d: 'approverComment' }), null],
      [f('Last control user', 'Último usuario de control', { d: 'lastControlUser' }), f('Last payment user', 'Último usuario de pago', { d: 'lastPaymentUser' })],
      [f('Show History', 'Mostrar Historial', {}, 'history'), null]
    ],
    sections: [
      {
        key: 'pendingPayments', en: 'Pending Payment', es: 'Pagos Pendientes',
        columns: [
          col('elevator', 'Elevator', 'Elevador'),
          col('docNumber', 'Nro Doc'),
          col('client', 'Client', 'Cliente'),
          col('cuit', 'CUIT'),
          col('docType', 'Doc Type', 'Tipo Doc'),
          col('detail', 'Detail', 'Detalle'),
          col('balanceDoc', 'Balance Doc', 'Saldo Doc'),
          col('paymentAction', 'Payment Action', 'Acción de Pago'),
          col('issueDate', 'Issue Date', 'Fecha Emisión'),
          col('contract', 'Contract', 'Contrato'),
          col('includedDocs', 'Included Docs', 'Doc Incluidos'),
          col('combobox', 'Combobox'),
          col('observations', 'Observations', 'Observaciones'),
          col('abSeller', 'AB Seller', 'AB Vendedor'),
          col('seller', 'Seller', 'Vendedor')
        ]
      },
      ATTACH
    ]
  },
  {
    id: 'PTP', name: 'Payment Ticket Pending', nameKey: 'modulePTP', historyTitle: 'STL Payment Ticket',
    listColumns: [
      { key: 'id', en: 'Ticket Number', es: 'Número de Ticket', t: 'id' },
      { key: 'producerName', en: 'Customer', es: 'Cliente', t: 'producerName' },
      { key: 'branch', en: 'Elevator', es: 'Acopio', t: 'branch' },
      { key: 'paymentPriority', en: 'Payment Priority', es: 'Prioridad de Pago', d: 'paymentPriority' },
      { key: 'team', en: 'Equipment', es: 'Equipo', t: 'team' },
      { key: 'assignedUser', en: 'Assigned User', es: 'Usuario Asignado', t: 'assignedUser' },
      { key: 'status', en: 'State', es: 'Estado', t: 'status' },
      { key: 'createdAt', en: 'Creation Date', es: 'Fecha de Creación', t: 'createdAt' }
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), f('Team', 'Equipo', { t: 'team' })],
      [f('Client', 'Cliente', { t: 'producerName' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('Created Date', 'Fecha de Creación', { t: 'ticketDate' }), f('Payment Priority', 'Prioridad de Pago', { d: 'paymentPriority' })],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), null],
      [f('BU Observation', 'Observación de BU', { d: 'buObservation' }),
        f('Settlement Observation', 'Observación de Liquidación', { d: 'settlementObservation' }, 'textarea')],
      [f('Control Observation', 'Observación de Control', { d: 'controlObservation' }, 'textarea'),
        f('Payment Observation', 'Observación de Pago', { d: 'paymentObservation' }, 'textarea')],
      [f('Payment Control Observation', 'Observación de Control de Pago', { d: 'paymentControlObservation' }, 'textarea'), null],
      [f('Type of Approval', 'Tipo de Aprobación', { d: 'approvalType' }), f('Approver Comment', 'Comentario del Aprobador', { d: 'approverComment' })],
      [f('Approval Submitted on', 'Aprobación Enviada el', { d: 'approvalSubmittedOn' }),
        f('Remedyforce Ticket Number', 'Número de Ticket Remedyforce', { d: 'remedyforceTicket' })],
      [f('Requested BU User', 'Usuario de BU Solicitante', { d: 'requestedBuUser' }), f('Last Settlement User', 'Último Usuario de Liquidación', { d: 'lastSettlementUser' })],
      [f('Last control user', 'Último usuario de control', { d: 'lastControlUser' }), f('Last Payment User', 'Último Usuario de Pago', { d: 'lastPaymentUser' })],
      [f('Show History', 'Mostrar Historial', {}, 'history'), f('Last Payment Control User', 'Último Usuario de Control de Pago', { d: 'lastPaymentControlUser' })]
    ],
    sections: [
      { key: 'pendingPayments', en: 'Pending Payment', es: 'Pagos Pendientes', rowModal: 'pendingPayment', columns: PRODUCER_DOCUMENT_COLUMNS },
      ATTACH
    ]
  },
  {
    id: 'BILL', name: 'Billing', nameKey: 'moduleBILL', historyTitle: 'STL Facturacion',
    listColumns: [
      { key: 'id', en: 'Ticket No', es: 'Ticket N°', t: 'id' },
      { key: 'producerName', en: 'Customer', es: 'Cliente', t: 'producerName' },
      { key: 'branch', en: 'Gathering', es: 'Acopio', t: 'branch' },
      { key: 'billingAction', en: 'Billing Action', es: 'Acción de Facturación', d: 'billingAction' },
      ...STD_LIST_TAIL
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), f('Assigned Team', 'Equipo Asignado', { t: 'team' })],
      [f('Customer', 'Cliente', { t: 'producerName' }), f('BU Name', 'BU Nombre', { d: 'buName' })],
      [f('Creation Date', 'Fecha de Creación', { t: 'createdAt' }), f('Billing Action', 'Acción de Facturación', { d: 'billingAction' })],
      [f('Gathering', 'Acopio', { t: 'branch' }), f('Service Contract', 'Contrato de Servicio', { d: 'serviceContract' })],
      [f('Harvest', 'Cosecha', { d: 'harvest' }), f('Product', 'Producto', { t: 'product' })],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('Certification Observation', 'Observación de Certificación', { d: 'certificationObservation' }, 'textarea'),
        f('Show History', 'Mostrar Historial', {}, 'history')]
    ],
    sections: [ATTACH]
  },
  {
    id: 'LSG', name: 'LSG', nameKey: 'moduleLSG', historyTitle: 'STL LSG',
    listColumns: [
      { key: 'id', en: 'Ticket No', es: 'Ticket N°', t: 'id' },
      { key: 'producerName', en: 'Customer', es: 'Cliente', t: 'producerName' },
      ...STD_LIST_TAIL
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), f('Assigned Team', 'Equipo Asignado', { t: 'team' })],
      [f('Customer', 'Cliente', { t: 'producerName' }), f('BU Name', 'BU Nombre', { d: 'buName' })],
      [f('AB Number', 'Número AB', { t: 'producerTaxId' }), f('Creation Date', 'Fecha de Creación', { t: 'createdAt' })],
      [f('Broker Name', 'Corredor Nombre', { d: 'brokerName' }), f('Show History', 'Mostrar Historial', {}, 'history')],
      [f('Country Station', 'Country Station', { t: 'branch' }), f('Customer Bank Accounts', 'Cuentas Bancarias de Clientes', {}, 'bankAccounts')],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('BU Observation', 'Observación de BU', { d: 'buObservation' }),
        f('Certification Observation', 'Observación de Certificación', { d: 'certificationObservation' }, 'textarea')],
      [f('Settlement Observation', 'Observación de Liquidación', { d: 'settlementObservation' }, 'textarea'),
        f('Payment Observation', 'Observación de Pago', { d: 'paymentObservation' }, 'textarea')],
      [f('Settlement Control Observation', 'Observación de Control de Liquidación', { d: 'settlementControlObservation' }, 'textarea'),
        f('Payment Control Observation', 'Observación de Control de Pago', { d: 'paymentControlObservation' }, 'textarea')]
    ],
    sections: [
      {
        key: 'loads', en: 'Loads', es: 'Cargas',
        columns: [
          col('gathering', 'Gathering', 'Acopio'),
          col('consignee', 'Consignee', 'Consignatario', 'check'),
          col('documentNumber', 'Document No (L# or H7)', 'Nro de Documento (L# o H7)'),
          col('loadType', 'Load Type', 'Tipo de Carga'),
          col('action', 'Payment / Settlement Action', 'Acción de Pago/Liquidación'),
          col('attachment', 'Attachment', 'Adjunto', 'attachment')
        ]
      },
      { key: 'pendingPayments', en: 'Pending Payment', es: 'Pagos Pendientes', rowModal: 'pendingPayment', columns: PRODUCER_DOCUMENT_COLUMNS },
      ATTACH
    ]
  },
  {
    id: 'ADJ', name: 'Adjustment', nameKey: 'moduleADJ', historyTitle: 'STL Request Adjustment Load',
    listColumns: [
      { key: 'id', en: 'Ticket No', es: 'Ticket N°', t: 'id' },
      { key: 'producerName', en: 'Customer', es: 'Cliente', t: 'producerName' },
      { key: 'branch', en: 'Gathering', es: 'Acopio', t: 'branch' },
      { key: 'settlementAction', en: 'Action', es: 'Acción', d: 'settlementAction' },
      { key: 'adjustmentConcept', en: 'Adjustment Concept', es: 'Concepto de Ajuste', d: 'adjustmentConcept' },
      ...STD_LIST_TAIL
    ],
    detailRows: [
      [f('Ticket Number', 'Número de billete', { t: 'id' }), f('Assigned Team', 'Equipo Asignado', { t: 'team' })],
      [f('Customer', 'Cliente', { t: 'producerName' }), f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' })],
      [f('AB Number', 'AB Number', { t: 'producerTaxId' }), f('Creation Date', 'Fecha de Creación', { t: 'createdAt' })],
      [f('Broker', 'Corredor', { d: 'broker' }), null],
      [f('Gathering', 'Acopio', { t: 'branch' }), f('Product', 'Producto', { t: 'product' })],
      [f('Associated Document', 'Documento Asociado', { d: 'associatedDocument' }), f('Adjustment Concept', 'Concepto de Ajuste', { d: 'adjustmentConcept' })],
      [f('Adjustment Instrument', 'Instrumento de Ajuste', { d: 'adjustmentInstrument' }), f('Collector / Producer', 'Acopiador / Productor', { d: 'collectorProducer' })],
      [f('Associated Document Number', 'Numero de Documento asociado', { d: 'associatedDocumentNumber' }), f('Harvest', 'Cosecha', { d: 'harvest' })],
      [f('Currency', 'Moneda', { d: 'currency' }), f('Requesting Commercial', 'Comercial solicitante', { d: 'commercialRequester' })],
      [f('Rate', 'Tarifa', { d: 'rate' }), f('Adjusted Tons', 'Toneladas ajustadas', { d: 'adjustedTons' })],
      [f('Total', 'Total', { d: 'total' }), f('Settlement / Payment Action', 'Acción de liquidación/pago', { d: 'settlementAction' })],
      [f('Adjustment Reason', 'Motivo del ajuste', { d: 'adjustmentReason' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('Observations', 'Observaciones', { d: 'observations' }, 'textarea'), f('Certification Comment', 'Comentario de certificación', { d: 'certificationComment' }, 'textarea')],
      [f('Payment Reviews', 'Revisiones de pago', { d: 'paymentReviews' }, 'textarea'),
        f('Payment Control Comments', 'Comentarios de control de pagos', { d: 'paymentControlComments' }, 'textarea')],
      [f('Adjustment No', 'N° de ajuste', { d: 'adjustmentNumber' }, 'textarea'), null],
      [f('Show History', 'Mostrar Historial', {}, 'history'), f('Customer Bank Accounts', 'Cuentas Bancarias de Clientes', {}, 'bankAccounts')],
      [f('Requested BU User', 'Usuario de BU solicitado', { d: 'requestedBuUser' }), f('Last Certification User', 'Último usuario de certificación', { d: 'lastCertificationUser' })],
      [f('Last Payment User', 'Último usuario de pagos', { d: 'lastPaymentUser' }), f('Last Payment Control User', 'Último usuario de control de pago', { d: 'lastPaymentControlUser' })]
    ],
    sections: [
      { key: 'pendingPayments', en: 'Associated Document', es: 'Documento Asociado', rowModal: 'pendingPayment', columns: PRODUCER_DOCUMENT_COLUMNS },
      ATTACH
    ]
  },
  {
    id: 'AFP', name: 'AF Payment', nameKey: 'moduleAFP', historyTitle: 'STL Pago AF',
    listColumns: [
      { key: 'id', en: 'Ticket No', es: 'Ticket N°', t: 'id' },
      { key: 'producerName', en: 'Customer', es: 'Cliente', t: 'producerName' },
      ...STD_LIST_TAIL
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), f('Assigned Team', 'Equipo Asignado', { t: 'team' })],
      [f('Customer', 'Cliente', { t: 'producerName' }), f('BU Name', 'BU Nombre', { d: 'buName' })],
      [f('AB Number', 'AB Number', { t: 'producerTaxId' }), f('Creation Date', 'Fecha de Creación', { t: 'createdAt' })],
      [f('Country Station', 'Country Station', { t: 'branch' }), f('Customer Bank Accounts', 'Cuentas Bancarias de Clientes', {}, 'bankAccounts')],
      [f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' }), f('Status', 'Estado', { t: 'status' }, 'status')],
      [f('BU Observation', 'Observación de BU', { d: 'buObservation' }), f('Show History', 'Mostrar Historial', {}, 'history')],
      [f('Payment Observation', 'Observación de Pago', { d: 'paymentObservation' }, 'textarea'),
        f('Payment Control Observation', 'Observación de Control de Pago', { d: 'paymentControlObservation' }, 'textarea')]
    ],
    sections: [
      {
        key: 'advances', en: 'Advances', es: 'Anticipos',
        columns: [
          col('gathering', 'Gathering', 'Acopio'),
          col('documentNumber', 'Document No (H4)', 'Nro de Documento (H4)'),
          col('advanceType', 'Advance Type', 'Tipo de Anticipo'),
          col('ticketValidation', 'Ticket Validation', 'Validación del Boleto'),
          col('action', 'Action', 'Acción'),
          col('paymentPriority', 'Payment Priority', 'Prioridad de Pago'),
          col('attachment', 'Attachment', 'Adjunto', 'attachment')
        ]
      },
      ATTACH
    ]
  },
  {
    id: 'RT', name: 'RT', nameKey: 'moduleRT', historyTitle: 'STL RT',
    listColumns: [
      { key: 'id', en: 'Ticket No', es: 'Ticket N°', t: 'id' },
      { key: 'producerName', en: 'Issuing Customer', es: 'Cliente Emisor', t: 'producerName' },
      { key: 'branch', en: 'Gathering', es: 'Acopio', t: 'branch' },
      ...STD_LIST_TAIL
    ],
    detailRows: [
      [f('Ticket Number', 'Número de Ticket', { t: 'id' }), null],
      [f('Gathering', 'Acopio', { t: 'branch' }), f('Product', 'Producto', { t: 'product' })],
      [f('Issuing Customer', 'Cliente Emisor', { t: 'producerName' }), f('Harvest', 'Cosecha', { t: 'campaign' })],
      [f('Receiving Customer', 'Cliente Receptor', { d: 'receiverClient' }), f('Freight Costs', 'Gastos de Flete', { d: 'freightCosts' })],
      [f('Condition to receive the goods', 'Condición para recibir la mercadería', { d: 'receiveCondition' }),
        f('Commercial discount (Commission + Paritaria)', 'Descuento comercial (Comisión + Paritaria)', { d: 'commercialDiscount' })],
      [f('Broker intervened?', '¿Intervino corredor?', { d: 'brokerIntervened' }),
        f('Transfer services to the receiver?', '¿Traslada servicios al receptor?', { d: 'transferServices' })],
      [f('Broker', 'Corredor', { d: 'broker' }), f('Total kilos to transfer', 'Kilos totales a transferir', { d: 'totalKilos' })],
      [f('Service Contract', 'Contrato de Servicio', { d: 'serviceContract' }), f('Attachment', 'Adjunto', { d: 'attachment' }, 'attachment')],
      'gap',
      [f('Creation Date', 'Fecha de Creación', { t: 'createdAt' }), f('Assigned Team', 'Equipo Asignado', { t: 'team' })],
      [f('BU Name', 'BU Nombre', { d: 'buName' }), f('Assigned User', 'Usuario Asignado', { t: 'assignedUser' })],
      [f('BU Observation', 'Observación de BU', { d: 'buObservation' }), f('Certification Observation', 'Observación de Certificación', { d: 'certificationObservation' })],
      'gap',
      [f('RT', 'RT', { d: 'rt' }), null],
      [f('J7/D#', 'J7/D#', { d: 'j7d' }), null],
      [f('NC', 'NC', { d: 'nc' }), null],
      [f('RI', 'RI', { d: 'ri' }), null],
      'gap',
      [f('Status', 'Estado', { t: 'status' }, 'status'), null],
      [f('Control Observation', 'Observación de Control', { d: 'controlObservation' }), null],
      [f('Show History', 'Mostrar Historial', {}, 'history'), null]
    ],
    sections: []
  }
];

/** Teams a ticket moves through ("Equipment" / "Assigned Team" filter). */
export const TEAMS = ['Certification', 'Settlement', 'Payment', 'Payment Control'];
