import { cn } from '@/lib/utils';
import Button from './Button';
import Typography from './Typography';

/**
 * Grid of read-only label/value `fields`. A field with `onClick` shows its value as a link button;
 * `isLink` only styles it as a link. `className` sets the columns and gap.
 */
const FieldGrid = ({ fields, className }) => (
  <dl className={cn('grid', className)}>
    {fields.map(({ label, value, isLink, onClick }) => (
      <div key={label} className="flex min-w-0 flex-col gap-1.5">
        <Typography variant="labelField" as="dt" className="text-muted-foreground">
          {label}
        </Typography>
        {onClick ? (
          <dd>
            <Button
              text={value}
              className="h-auto bg-transparent p-0 text-link underline hover:bg-transparent cursor-pointer"
              onClick={onClick}
            />
          </dd>
        ) : (
          <Typography
            variant="fieldValue"
            as="dd"
            className={isLink ? 'text-link underline' : 'break-words text-metadata'}
          >
            {value}
          </Typography>
        )}
      </div>
    ))}
  </dl>
);

export default FieldGrid;
