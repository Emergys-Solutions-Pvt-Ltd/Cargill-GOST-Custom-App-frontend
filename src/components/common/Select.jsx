import { useContext, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';
import { LanguageContext } from '@/context/LanguageContext';
import SearchInput from './SearchInput';
import Typography from './Typography';

const BATCH_SIZE = 20;
const SCROLL_END_OFFSET = 20;
const optionRowClassName = 'flex w-full items-center justify-between text-left text-foreground outline-none';

// default: form/filter field; compact: small fit-width dropdown (e.g. rows per page in Pagination)
const variantStyles = {
  default: {
    wrapper: 'h-8 w-90.5',
    trigger: 'gap-2 rounded-sm bg-muted px-2.5 py-0.5',
    content: 'w-(--radix-popover-trigger-width) p-0',
    list: 'py-1',
    row: 'h-9 gap-2.5 px-4 hover:bg-secondary focus-visible:bg-secondary',
    selectedRow: '',
    check: 'text-primary',
  },
  compact: {
    wrapper: 'h-9 w-fit',
    trigger: 'gap-1.5 rounded-lg bg-card pr-2 pl-2.5',
    content: 'w-auto min-w-36 p-1',
    list: 'flex flex-col gap-1',
    row: 'gap-2 rounded-md py-1 pr-2 pl-1.5 hover:bg-accent focus-visible:bg-accent',
    selectedRow: 'bg-accent',
    check: 'text-foreground',
  },
};

/**
 * Dropdown with search. `options` is [{ label, value }].
 * Single select: `value` is one value. Multi select (`isMultiSelectAllowed`): `value` is an array.
 * `onChange` returns the new value. A "None" row clears the selection (null, or [] for multi select).
 * Shows 8 rows at a time and renders more options as the list scrolls.
 * 32px tall; pass e.g. className="h-10" for another height. `isDisabled` greys it out and stops it opening.
 * `variant="compact"` gives the small fit-width look used for rows per page. `ariaLabel` names the trigger for screen readers.
 */
const Select = ({ value, options, onChange, placeholder, isMultiSelectAllowed = false, isDisabled = false, className, hideSearch = false, hideNone = false, variant = 'default', ariaLabel }) => {
  const { t } = useContext(LanguageContext);
  const styles = variantStyles[variant];
  const [isOpen, setIsOpen] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [visibleCount, setVisibleCount] = useState(BATCH_SIZE);

  const isSelected = (optionValue) =>
    isMultiSelectAllowed ? value?.includes(optionValue) : value === optionValue;

  const selectedLabels = options
    .filter((option) => isSelected(option.value))
    .map((option) => option.label)
    .join(', ');

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchText.toLowerCase()),
  );

  const handleOpenChange = (open) => {
    setIsOpen(open);
    setSearchText('');
    setVisibleCount(BATCH_SIZE);
  };

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setVisibleCount(BATCH_SIZE);
  };

  const handleListScroll = ({ currentTarget }) => {
    const isNearEnd =
      currentTarget.scrollTop + currentTarget.clientHeight >= currentTarget.scrollHeight - SCROLL_END_OFFSET;
    if (isNearEnd) setVisibleCount((count) => count + BATCH_SIZE);
  };

  const handleNoneClick = () => {
    onChange(isMultiSelectAllowed ? [] : null);
    setIsOpen(false);
  };

  const handleOptionClick = (optionValue) => {
    if (!isMultiSelectAllowed) {
      onChange(optionValue);
      setIsOpen(false);
      return;
    }
    const selectedValues = value ?? [];
    onChange(
      selectedValues.includes(optionValue)
        ? selectedValues.filter((selectedValue) => selectedValue !== optionValue)
        : [...selectedValues, optionValue],
    );
  };

  return (
    <div className={cn(styles.wrapper, className)}>
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <button
            type="button"
            disabled={isDisabled}
            aria-label={ariaLabel}
            className={cn(
              'flex h-full w-full items-center justify-between border border-input text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/25 disabled:cursor-not-allowed disabled:opacity-50',
              styles.trigger,
            )}
          >
            <Typography variant="body" as="span" className={cn('truncate', !selectedLabels && 'text-disabled')}>
              {selectedLabels || placeholder}
            </Typography>
            <ChevronDown
              className={cn('size-4 shrink-0 text-muted-foreground transition-transform', isOpen && 'rotate-180')}
            />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" className={styles.content}>
         {!hideSearch && <div className="border-b border-border p-3">
            <SearchInput value={searchText} onChange={handleSearchChange} placeholder={t('search')} className="w-full" />
          </div> }
          <div className={cn('max-h-72  overflow-y-auto', styles.list)} onScroll={handleListScroll}>
            {!hideNone && (
              <button type="button" onClick={handleNoneClick} className={cn(optionRowClassName, styles.row)}>
                <Typography variant="body" as="span" className="truncate">
                  {t('none')}
                </Typography>
              </button>
            )}
            {filteredOptions.slice(0, visibleCount).map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOptionClick(option.value)}
                className={cn(optionRowClassName, styles.row, isSelected(option.value) && styles.selectedRow)}
              >
                <Typography variant="body" as="span" className="truncate">
                  {option.label}
                </Typography>
                {isSelected(option.value) && <Check className={cn('size-4 shrink-0', styles.check)} />}
              </button>
            ))}
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default Select;
