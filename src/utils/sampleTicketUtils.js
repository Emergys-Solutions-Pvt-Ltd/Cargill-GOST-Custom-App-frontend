const SAMPLE_COMPANIES = [
  'J. V. AGRA S.R.L.',
  'SESICO S A',
  'GRAIN BUSINESS S.A.',
  'INTAGRO PUBLICIDAD S.A.',
  'COMMERCIAL AGRO S.R.L.',
  'ENRIQUE R ZENI Y CIA S.A.',
];
const SAMPLE_STATUSES = [
  { labelKey: 'statusAssignedPayment', variant: 'assigned' },
  { labelKey: 'statusAssignedForControl', variant: 'info' },
  { labelKey: 'statusPendingExecution', variant: 'pending' },
  { labelKey: 'statusCompleted', variant: 'success' },
];
const SAMPLE_TEAMS = ['teamPayment', 'teamControl', 'teamSettlement'];

/** 50 sample list tickets with ids like `${idPrefix}-003826`. `date` is ISO (YYYY-MM-DD) so it sorts correctly. */
export const createSampleTickets = (idPrefix) =>
  Array.from({ length: 50 }, (_, index) => {
    const company = SAMPLE_COMPANIES[index % SAMPLE_COMPANIES.length];
    return {
      id: `${idPrefix}-${String(3826 - index).padStart(6, '0')}`,
      corridor: company,
      beneficiary: company,
      date: `2026-01-${String((index % 28) + 1).padStart(2, '0')}`,
      status: SAMPLE_STATUSES[index % SAMPLE_STATUSES.length],
      team: SAMPLE_TEAMS[index % SAMPLE_TEAMS.length],
      assignedUser: '',
    };
  });
