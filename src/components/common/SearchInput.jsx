import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import searchIcon from '@/assets/icons/searchIcon.svg';

/**
 * Search box with a leading icon; the parent controls `value`, `onChange`, `placeholder` and can swap the `icon`.
 * 32px tall; pass e.g. className="h-10" for another height.
 */
const SearchInput = ({ value, onChange, placeholder, icon = searchIcon, className, ...props }) => (
  <div className={cn('relative h-8 w-[287px]', className)}>
    <img src={icon} alt="" className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2" />
    <Input
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="h-full rounded-sm border bg-card py-0.5 pr-1 pl-12 text-sm font-normal leading-normal placeholder:text-disabled focus-visible:ring-2 focus-visible:ring-ring/25"
      {...props}
    />
  </div>
);

export default SearchInput;
