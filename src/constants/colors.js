// Single source of truth for app colors (from the Figma design system).
// Keys are CSS variable names; main.jsx writes them onto :root, and Tailwind / shadcn tokens read them.
import { hexToRgbChannels } from '../utils/colorUtils';

const palette = {
  brandPrimary: '#00843D',
  brandDarkGreen: '#003919',
  surfaceCanvas: '#FFFBF7',
  surfaceDefault: '#FFFFFF',
  surfaceSubtle: '#F9FAFB',
  surfaceIcon: '#ECFFF5',
  surfaceHover: '#F3F1EC',
  surfaceSelected: '#E8F4EC',
  textBody: '#1F2A37',
  textHeading: '#111928',
  ticketDescription: '#374151',
  textMetadata: '#111827',
  textSecondary: '#6B7280',
  textDisabled: '#9CA3AF',
  borderDefault: '#D1D5DB',
  borderSubtle: '#E5E7EB',
  linkDefault: '#1C64F2',
  statusPendingSurface: '#FEECDC',
  statusPendingText: '#C97601',
  statusIncludedSurface: '#EDE9FE',
  statusApprovedSurface: '#E1EFFE',
  statusDestructive: '#E02424',
  statusInfoText: '#3B82F6',
  statusInfoBorder: '#D6E8FD',
  statusAssignedText: '#7C3AED',
  avatarUserPurple: '#7D3CD3',
  statusAssignedBorder: '#E1D1FE',
  statusWarningSurface: '#FEF3C7',
  statusWarningText: '#D97706',
  statusWarningBorder: '#FEECA5',
  statusSuccessSurface: '#D1FAE5',
  statusSuccessText: '#09986B',
  statusSuccessBorder: '#C4F3DA',
  statusErrorSurface: '#FEE2E2',
  statusErrorBorder: '#FFA7A7',
  loginPanelTop: '#001D0E',
  loginPanelBottom: '#144D2E',
  textMessage: '#4F5761',
  surfaceMint: '#ECFFF5',
  red50: '#FDF2F2', // Figma Red/50
  navigationLightGrey: '#A6A6A6', // Figma Navigation Light Grey
  gray600: '#4B5563', // Figma gray/600
  greyIcon: '#EBEBEB', // Figma Grey Icon
  grey: '#797979', // Figma Grey
  scrollbarThumb: '#CCCCCC',
  timelineLine: '#EBEBEB',
  errorTitleGrey: '#565656', // not in Figma variables: 404 page title
  navigationGrey: '#4E4E4E', // Figma Navigation Grey // not in Figma variables: history timeline connector // not in Figma: custom scrollbar thumb
  overlayBackdrop: '#000000', // not in Figma: shadcn's built-in overlay color
  toastSurface: '#2D3438', // Figma toast background
  toastShadow: '#0305121A', // Figma toast shadow (10% opacity)
};

export const colors = {
  // shadcn tokens
  background: palette.surfaceCanvas,
  foreground: palette.textBody,
  card: palette.surfaceDefault,
  'card-foreground': palette.textBody,
  'icon-surface': palette.surfaceIcon,
  popover: palette.surfaceDefault,
  'popover-foreground': palette.textBody,
  primary: palette.brandPrimary,
  'primary-foreground': palette.surfaceDefault,
  secondary: palette.surfaceHover,
  'secondary-foreground': palette.textBody,
  muted: palette.surfaceSubtle,
  'muted-foreground': palette.textSecondary,
  accent: palette.surfaceSelected,
  'accent-foreground': palette.textBody,
  destructive: palette.statusDestructive,
  border: palette.borderSubtle,
  input: palette.borderDefault,
  ring: palette.brandPrimary,
  sidebar: palette.surfaceDefault,
  'sidebar-foreground': palette.textBody,
  'sidebar-primary': palette.brandPrimary,
  'sidebar-primary-foreground': palette.surfaceDefault,
  'sidebar-accent': palette.surfaceHover,
  'sidebar-accent-foreground': palette.textBody,
  'sidebar-border': palette.borderSubtle,
  'sidebar-ring': palette.brandPrimary,

  // App-specific tokens (one per Figma role that shadcn has no slot for)
  'brand-dark': palette.brandDarkGreen,
  heading: palette.textHeading,
  metadata: palette.textMetadata,
  disabled: palette.textDisabled,
  link: palette.linkDefault,
  success: palette.brandPrimary,
  'ticket-description': palette.ticketDescription,
  pending: palette.statusPendingSurface,
  'pending-foreground': palette.statusPendingText,
  included: palette.statusIncludedSurface,
  approved: palette.statusApprovedSurface,
  'remove-user-background': palette.red50,
  overlay: palette.overlayBackdrop,

  // Badge tokens (one surface / text / border set per badge variant)
  'badge-info': palette.statusApprovedSurface,
  'badge-info-foreground': palette.statusInfoText,
  'badge-info-border': palette.statusInfoBorder,
  'badge-assigned': palette.statusIncludedSurface,
  'badge-assigned-foreground': palette.statusAssignedText,
  'badge-assigned-border': palette.statusAssignedBorder,
  'badge-pending': palette.statusWarningSurface,
  'badge-pending-foreground': palette.statusWarningText,
  'badge-pending-border': palette.statusWarningBorder,
  'badge-success': palette.statusSuccessSurface,
  'badge-success-foreground': palette.statusSuccessText,
  'badge-success-border': palette.statusSuccessBorder,
  'badge-error': palette.statusErrorSurface,
  'badge-error-foreground': palette.statusDestructive,
  'badge-error-border': palette.statusErrorBorder,
  'badge-cancelled-foreground': '#8A2C0D',

  // Login page
  'login-panel-start': palette.loginPanelTop,
  'login-panel-end': palette.loginPanelBottom,
  'login-message': palette.textMessage,

  // Navbar avatar (by role)
  'avatar-user': palette.avatarUserPurple,
  'avatar-admin': palette.statusInfoText,

  // Accordion
  'accordion-icon': palette.surfaceMint,

  // Language switch (inactive EN / ES label)
  'language-inactive': palette.navigationLightGrey,

  // Form field label (Figma neutral/700)
  'field-label': palette.ticketDescription,

  // Copyright footer text (Figma gray/600)
  'footer-text': palette.gray600,

  // History timeline connector / sub-tab group border, and timeline user + time text
  'grey-icon': palette.greyIcon,
  'grey-text': palette.grey,

  // Custom scrollbar (index.css)
  'scrollbar-thumb': palette.scrollbarThumb,

  // History timeline connector line
  'timeline-line': palette.timelineLine,

  // 404 page (title and message)
  'error-title': palette.errorTitleGrey,
  'error-message': palette.navigationGrey,

  // Toast message pill
  toast: palette.toastSurface,
  'toast-foreground': palette.surfaceDefault,
  'toast-shadow': palette.toastShadow,

  // Legacy CSS uses rgba(var(--primary-rgb), alpha)
  'primary-rgb': hexToRgbChannels(palette.brandPrimary),
};
