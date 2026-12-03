import { cn } from '@/lib/utils';
import Typography from './Typography';

/** Label above a form control (`children`), in the Figma field-label style. `isRequired` adds a red "*". */
const FormField = ({ label, isRequired = false, children, className }) => (
  <div className={cn('flex flex-col gap-2', className)}>
    <Typography variant="labelField" className="text-field-label">
      {label}
      {isRequired && <span className="ml-1 text-destructive">*</span>}
    </Typography>
    {children}
  </div>
);

export default FormField;
