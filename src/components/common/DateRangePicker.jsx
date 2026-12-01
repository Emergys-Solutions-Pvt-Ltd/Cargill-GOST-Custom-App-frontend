import { useContext, useState } from 'react';
import { enUS, es } from 'react-day-picker/locale';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarTodayIcon } from '@/components/icons';
import { LanguageContext } from '@/context/LanguageContext';
import { formatDateRange } from '@/utils/dateUtils';
import { cn } from '@/lib/utils';
import Typography from './Typography';

const calendarLocales = { en: enUS, es };

/**
 * Date range field: optional `label` above a "Select range" box; clicking it opens a two-month calendar.
 * `value` is { from, to } (Dates) or undefined; `onChange` returns the new range.
 * `errorMessage` turns the border red and shows the message below; `disabled` greys the field out.
 */
const DateRangePicker = ({ label, value, onChange, placeholder, errorMessage, disabled = false, className }) => {
  const { t, language } = useContext(LanguageContext);
  const [isOpen, setIsOpen] = useState(false);
  const selectedText = formatDateRange(value, language);

  return (
    <div className={cn('flex w-90.5 flex-col gap-2', className)}>
      {label && (
        <Typography variant="labelField" className={disabled ? 'text-disabled' : 'text-field-label'}>
          {label}
        </Typography>
      )}
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            disabled={disabled}
            className={cn(
              'flex h-8 w-full items-center gap-2.5 rounded-sm border bg-muted px-2.5 outline-none focus-visible:ring-2 focus-visible:ring-ring/25',
              errorMessage ? 'border-destructive' : 'border-input',
              disabled ? 'text-disabled' : 'text-muted-foreground',
            )}
          >
            <Typography
              variant="fieldText"
              className={cn('flex-1 truncate text-left', selectedText && !disabled && 'text-foreground')}
            >
              {selectedText || placeholder || t('selectRange')}
            </Typography>
            <CalendarTodayIcon className="size-3 shrink-0" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" alignOffset={-10} className="w-auto p-0">
          <Calendar
            mode="range"
            numberOfMonths={2}
            selected={value}
            onSelect={onChange}
            defaultMonth={value?.from}
            locale={calendarLocales[language]}
          />
        </PopoverContent>
      </Popover>
      {errorMessage && (
        <Typography variant="fieldText" className="text-destructive">
          {errorMessage}
        </Typography>
      )}
    </div>
  );
};

export default DateRangePicker;
