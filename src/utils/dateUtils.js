const DATE_FORMAT = { day: '2-digit', month: '2-digit', year: 'numeric' };

/** Formats a date as a short numeric date in the given language, e.g. 11/30/2026 (en) or 30/11/2026 (es). */
export const formatDate = (date, language) => date.toLocaleDateString(language, DATE_FORMAT);

/** Formats the time of a date in the given language, e.g. 12:24 PM (en) or 12:24 (es). */
export const formatTime = (date, language) => date.toLocaleTimeString(language, { hour: 'numeric', minute: '2-digit' });

/** Formats an API timestamp as day-month-year and time, e.g. 11-Nov-2025 06:53 AM. */
export const formatDateTime = (timestamp, language) => {
  const date = new Date(timestamp);
  const { day, month, year } = Object.fromEntries(
    new Intl.DateTimeFormat(language, { day: '2-digit', month: 'short', year: 'numeric' })
      .formatToParts(date)
      .map(({ type, value }) => [type, value]),
  );
  return `${day}-${month}-${year} ${date.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit' })}`;
};

/** Local calendar date as YYYY-MM-DD, for comparing with ISO date strings from the API. */
export const toIsoDate = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** Formats an ISO date string (YYYY-MM-DD) for display, without time-zone shifts. */
export const formatIsoDate = (isoDate, language) => {
  const [year, month, day] = isoDate.split('-').map(Number);
  return formatDate(new Date(year, month - 1, day), language);
};

/** Formats a { from, to } range as "from – to"; returns '' when no start date is chosen. */
export const formatDateRange = (range, language) => {
  if (!range?.from) return '';
  const from = formatDate(range.from, language);
  return range.to ? `${from} – ${formatDate(range.to, language)}` : from;
};
