import { cn } from '@/lib/utils';

// Text styles from the Figma design system (Inter, 0 tracking). Add new styles here, not in pages.
const variantStyles = {
  displayHeading: 'text-4xl font-semibold leading-tight',                // Semi Bold 36 / 125%
  loginHeroTitle: 'text-login-hero font-normal leading-none',           // Regular 53 / 100%
  loginHeroDescription: 'text-description font-normal leading-none',    // Regular 15 / 100%
  loginTitle: 'text-login-title font-bold leading-login text-heading',   // Bold 26 / 161%
  loginMessage: 'text-base leading-login',                               // Regular 16 / 161%
  pageHeading: 'text-xl font-semibold leading-[normal] text-heading',   // Semi Bold 20 / auto
  recordHeading: 'text-xl font-bold leading-9 text-heading',            // Bold 20 / 36px
  sectionHeading: 'text-lg font-semibold leading-normal text-heading',  // Semi Bold 18 / 150%
  body: 'text-sm leading-normal',                                       // Regular 14 / 150%
  bodyCompact: 'text-sm leading-5',                                     // Regular 14 / 20px
  bodyCompactBold: 'text-sm font-semibold leading-5',                   // Semi Bold 14 / 20px
  ticketDescription: 'text-[15px] leading-[22px] text-ticket-description',
  labelControl: 'text-sm font-medium leading-normal',                   // Medium 14 / 150%
  labelControlCount: 'text-sm font-extrabold leading-normal',           // Extra Bold 14 / 150%
  footerText: 'text-footer font-medium leading-footer',                 // Medium 13 / 161%
  footerLink: 'text-footer font-semibold leading-footer',               // Semi Bold 13 / 161%
  labelNavigation: 'text-sm font-medium leading-[normal]',              // Medium 14 / auto
  supporting: 'text-[13px] leading-[normal]',                           // Regular 13 / auto
  tableHeading: 'text-xs font-semibold leading-normal',                 // Semi Bold 12 / 150%
  labelField: 'text-xs font-medium leading-[18px]',                     // Medium 12 / 18px
  fieldValue: 'text-sm font-medium leading-none',                       // Medium 14 / 100%
  fieldText: 'text-xs leading-4.5',                                     // Regular 12 / 18px
  bodySmall: 'text-xs leading-normal',                                 // Regular 12 / 150%
  tooltip: 'text-xs leading-[13px]',                                    // Regular 12 / 13px
  userName: 'text-sm font-semibold leading-[14px]',                     // Semi Bold 14 / 14px
  userRole: 'text-[11px] leading-[12px]',                               // Regular 11 / 12px
  avatarInitials: 'text-xs font-semibold leading-none',                 // Semi Bold 12 / 100%
  languageOption: 'text-xs font-semibold leading-3',                    // Semi Bold 12 / 12px
  languageOptionActive: 'text-xs font-bold leading-3',                  // Bold 12 / 12px
  labelStatus:'text-[11px] font-medium leading-normal',                // Medium 11 / 150%
  tabLabel: 'text-xs leading-[normal]',                                 // Regular 12 / auto
  tabLabelActive: 'text-xs font-medium leading-[normal]',               // Medium 12 / auto
  fileType: 'text-3xs font-bold leading-none',                          // Bold 10 / 100%
  caption: 'text-[10px] leading-tight',                                 // Regular 10 / 125%
  bodyRelaxed: 'text-sm leading-[22px]',                                // Regular 14 / 22px
  bodyRelaxedBold: 'text-sm font-semibold leading-[22px]',              // Semi Bold 14 / 22px
  toastMessage: 'text-sm font-semibold leading-5.5',                    // Semi Bold 14 / 22px
  captionRelaxed: 'text-xs leading-[22px]',                             // Regular 12 / 22px
  captionRelaxedMedium: 'text-xs font-medium leading-[22px]',           // Medium 12 / 22px
  linkLarge: 'text-[15px] leading-[22px]',                              // Regular 15 / 22px
  errorTitle: 'text-3xl font-medium leading-normal tracking-error uppercase', // Medium 30 / auto, 4.8px tracking
  errorMessage: 'text-lg font-light leading-7',                         // Light 18 / 28px
};

const defaultTags = {
  displayHeading: 'h1',
  loginHeroTitle: 'h1',
  loginHeroDescription: 'p',
  loginTitle: 'h2',
  loginMessage: 'p',
  pageHeading: 'h1',
  recordHeading: 'h1',
  sectionHeading: 'h2',
  body: 'p',
  bodyCompact: 'p',
  ticketDescription: 'p',
  supporting: 'p',
  bodySmall: 'p',
};

/** Renders text in one of the design-system styles; `as` overrides the HTML tag. */
const Typography = ({ variant = 'body', as, className, ...props }) => {
  const Tag = as || defaultTags[variant] || 'span';
  return <Tag className={cn(variantStyles[variant], className)} {...props} />;
};

export default Typography;
