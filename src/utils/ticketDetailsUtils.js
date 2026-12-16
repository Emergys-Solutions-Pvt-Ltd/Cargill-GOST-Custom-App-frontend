import { formatDate, formatIsoDate, formatTime } from './dateUtils';

const EMPTY_VALUE = '-';

/**
 * Display text for a ticket field value from the API: '-' when empty;
 * `format` 'date' (YYYY-MM-DD) or 'dateTime' (ISO date-time) is formatted in the given language.
 */
export const formatFieldValue = (value, format, language) => {
  if (value === null || value === undefined || value === '') return EMPTY_VALUE;
  if (format === 'date') return formatIsoDate(value, language);
  if (format === 'dateTime') {
    const date = new Date(value);
    return `${formatDate(date, language)} ${formatTime(date, language)}`;
  }
  return value;
};
