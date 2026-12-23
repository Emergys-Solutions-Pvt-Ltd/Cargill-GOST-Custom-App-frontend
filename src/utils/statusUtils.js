// Badge color per status text from the API
const STATUS_BADGE_VARIANTS = {
  Completed: 'success',
  'In Progress': 'info',
  New: 'assigned',
  'Pending Approval': 'pending',
  Rejected: 'error',
  Completado: 'success',
  'En Proceso': 'info',
  Pendiente: 'pending',
  Rechazado: 'error',
};

/** Badge variant for an API status, e.g. "Completed" → "success"; unknown statuses use "info". */
export const getStatusBadgeVariant = (status) => STATUS_BADGE_VARIANTS[status] ?? 'info';

// English text for the Spanish statuses the backend sends; shown in the filter in every app language
const STATUS_ENGLISH_LABELS = {
  'Asignado a Certificación': 'Assigned to Certification',
  'Asignado a la BU': 'Assigned to BU',
  'Asignado a Liquidación': 'Assigned to Settlement',
  'Asignado al Pago': 'Assigned to Payment',
  'Asignado para controlar': 'Assigned to Control',
  Anulado: 'Voided',
  Cancelado: 'Cancelled',
  Completado: 'Completed',
  'Documento Pendiente de CAE': 'CAE Document Pending',
  'En Proceso': 'In Progress',
  Pendiente: 'Pending',
  'Pendiente de aprobación mayor al límite': 'Pending Approval Above Limit',
  'Pendiente de aprobación menor al límite': 'Pending Approval Below Limit',
  'Pendiente de ejecución': 'Pending Execution',
  Rechazado: 'Rejected',
  'RT en error': 'RT in Error',
  'Solicitud Aprobada': 'Request Approved',
  Terminado: 'Completed',
};

/** English text for an API status, e.g. "Terminado" → "Completed"; statuses already in English are returned as they are. */
export const getStatusEnglishLabel = (status) => STATUS_ENGLISH_LABELS[status] ?? status;
