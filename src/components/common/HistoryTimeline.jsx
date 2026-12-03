import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { formatDate, formatTime } from '@/utils/dateUtils';
import Typography from './Typography';

/**
 * Vertical timeline of changes, newest first as given: a green dot per entry joined by a line,
 * the change and who made it on the left, date and time on the right.
 * `entries` is [{ id, description, user, changedAt }] where `changedAt` is an ISO date-time string.
 */
const HistoryTimeline = ({ entries }) => {
  const { t, language } = useContext(LanguageContext);

  if (entries.length === 0) {
    return (
      <Typography variant="bodySmall" className="py-6 text-center text-muted-foreground">
        {t('noHistory')}
      </Typography>
    );
  }

  return (
    <ol>
      {entries.map(({ id, description, user, changedAt }, index) => {
        const changedDate = new Date(changedAt);
        const isLast = index === entries.length - 1;
        return (
          <li key={id} className="relative flex justify-between gap-4 pb-5 pl-6 last:pb-0">
            <span className="absolute top-1.5 left-0 size-2.5 rounded-full bg-primary" aria-hidden="true" />
            {!isLast && <span className="absolute top-5 bottom-0 left-1 w-0.5 bg-timeline-line" aria-hidden="true" />}
            <div className="flex min-w-0 flex-col gap-1">
              <Typography variant="bodyCompactBold" className="text-heading">
                {description}
              </Typography>
              <Typography variant="bodySmall" className="text-muted-foreground">
                {user}
              </Typography>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <Typography variant="bodySmall" className="text-heading">
                {formatDate(changedDate, language)}
              </Typography>
              <Typography variant="bodySmall" className="text-muted-foreground">
                {formatTime(changedDate, language)}
              </Typography>
            </div>
          </li>
        );
      })}
    </ol>
  );
};

export default HistoryTimeline;
