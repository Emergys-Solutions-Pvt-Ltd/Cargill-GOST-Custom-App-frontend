import { cn } from '@/lib/utils';
import Typography from './Typography';

/** Button that looks like a text link (blue). `variant` is the Typography style. */
const LinkButton = ({ variant = 'bodyCompact', className, ...props }) => (
  <Typography
    as="button"
    type="button"
    variant={variant}
    className={cn('cursor-pointer text-left text-link outline-none hover:underline focus-visible:underline', className)}
    {...props}
  />
);

export default LinkButton;
