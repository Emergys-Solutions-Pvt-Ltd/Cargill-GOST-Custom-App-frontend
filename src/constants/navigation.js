import {
  AccountBalanceIcon,
  AccountBalanceWalletIcon,
  AssignmentIcon,
  ConfirmationNumberIcon,
  FilterListIcon,
  HourglassEmptyIcon,
  ReceiptLongIcon,
  SettingsIcon,
  SyncAltIcon,
} from '@/components/icons';

// Route segment of the Billing Details sub-tab: /billing/request-details/:ticketId/billing-details
export const BILLING_DETAILS_SEGMENT = 'billing-details';

// Left navigation panel items, in menu order. `path` is the section root; the item is active on any page under it.
export const NAV_ITEMS = [
  { id: 'dailyActionEntries', labelKey: 'dailyActionEntries', path: '/daily-action-entries', icon: AssignmentIcon },
  { id: 'sspt', labelKey: 'moduleSSPT', path: '/secondary-school-payment-ticket', icon: ConfirmationNumberIcon },
  { id: 'ptp', labelKey: 'modulePTP', path: '/payment-ticket-pending', icon: HourglassEmptyIcon },
  { id: 'billing', labelKey: 'moduleBILL', path: '/billing', icon: ReceiptLongIcon },
  { id: 'lsg', labelKey: 'moduleLSG', path: '/lsg', icon: AccountBalanceIcon },
  { id: 'adjustments', labelKey: 'adjustments', path: '/adjustments', icon: FilterListIcon },
  { id: 'afPayment', labelKey: 'moduleAFP', path: '/af-payment', icon: AccountBalanceWalletIcon },
  { id: 'rt', labelKey: 'moduleRT', path: '/rt', icon: SyncAltIcon },
  { id: 'admin', labelKey: 'admin', path: '/admin', icon: SettingsIcon },
];
