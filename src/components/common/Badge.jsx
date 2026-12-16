import { Badge as ShadcnBadge } from '@/components/ui/badge';
import Typography from '@/components/common/Typography';
import { cn } from '@/lib/utils';

// Color set per badge variant (tokens come from src/constants/colors.js)
const variantStyles = {
  info: 'bg-badge-info text-badge-info-foreground border-badge-info-border',
  assigned: 'bg-badge-assigned text-badge-assigned-foreground border-badge-assigned-border',
  pending: 'bg-badge-pending text-badge-pending-foreground border-badge-pending-border',
  success: 'bg-badge-success text-badge-success-foreground border-badge-success-border',
  error: 'bg-badge-error text-badge-error-foreground border-badge-error-border',
  cancelled: 'bg-pending text-badge-cancelled-foreground',
  plain: 'border-transparent bg-transparent text-foreground',
};

/** Pill-shaped status label; `variant` picks the color, `children` is the (translated) text. */
const Badge = ({ variant = 'info', textVariant = 'labelStatus', className, children, ...props }) => (
  <ShadcnBadge className={cn('h-auto px-[7.55px] py-0.5 font-normal', variantStyles["plain"], className)} {...props}>
    <Typography variant={ 'supporting' }>{children}</Typography>
  </ShadcnBadge>
);

export default Badge;
