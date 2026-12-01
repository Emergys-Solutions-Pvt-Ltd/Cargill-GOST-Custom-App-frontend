import { cn } from '@/lib/utils';
import Typography from './Typography';

/** Label above a form control (`children`), in the Figma field-label style. */
const FormField = ({ label, children, className }) => (
  <div className={cn('flex flex-col gap-2', className)}>
    <Typography variant="labelField" className="text-field-label">
      {label}
    </Typography>
    {children}
  </div>
);

export default FormField;
