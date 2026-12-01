import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** Text field; the parent controls `value`, `onChange` and `placeholder`. 32px tall; pass e.g. className="h-10" for another height. */
const TextInput = ({ value, onChange, placeholder, className, ...props }) => (
  <Input
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    className={cn(
      'h-8 w-[286px] rounded-sm border border-input bg-muted px-3 py-0 text-sm font-normal leading-tight md:text-sm placeholder:text-disabled focus-visible:ring-2 focus-visible:ring-ring/25',
      className,
    )}
    {...props}
  />
);

export default TextInput;
