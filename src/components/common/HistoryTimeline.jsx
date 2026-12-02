import Typography from './Typography';

/**
 * Vertical activity timeline: a green dot per entry joined by a connector line.
 * `entries`: [{ id, action, user, date, time }], newest first.
 */
const HistoryTimeline = ({ entries }) => (
  <ol className="flex flex-col pr-5">
    {entries.map((entry, index) => (
      <li key={entry.id} className="flex gap-4.5">
        <div className="flex w-7.5 shrink-0 flex-col items-center pt-1">
          <span className="size-3 shrink-0 rounded-full bg-primary" />
          {index < entries.length - 1 && <span className="w-0.5 flex-1 bg-grey-icon" />}
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5 pb-7">
          <Typography variant="bodyRelaxedBold" as="p" className="text-metadata">
            {entry.action}
          </Typography>
          <Typography variant="bodyRelaxed" className="text-grey-text">
            {entry.user}
          </Typography>
        </div>
        <div className="flex w-28.5 shrink-0 flex-col items-end gap-0.5 pb-7">
          <Typography variant="captionRelaxedMedium" className="text-metadata">
            {entry.date}
          </Typography>
          <Typography variant="captionRelaxed" className="text-grey-text">
            {entry.time}
          </Typography>
        </div>
      </li>
    ))}
  </ol>
);

export default HistoryTimeline;
