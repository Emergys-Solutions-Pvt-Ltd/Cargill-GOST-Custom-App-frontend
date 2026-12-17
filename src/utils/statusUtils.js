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
