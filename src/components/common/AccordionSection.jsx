import Accordion from './Accordion';
import DataTable from './DataTable';
import LinkButton from './LinkButton';
import Typography from './Typography';

const AccordionSection = ({
  title,
  icon,
  type,
  fields,
  columns,
  rows,
  pagination,
  gridClassName = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}) => {
  if (type !== 'grid' && type !== 'table') {
    throw new Error(`Unsupported accordion section type: ${type}`);
  }

  return (
    <Accordion label={title} icon={icon}>
      {type === 'grid' ? (
        <dl className={`grid gap-x-6 gap-y-4 ${gridClassName}`}>
          {fields.map(({ label, value, isLink, onClick }) => (
            <div key={label} className="flex min-w-0 flex-col gap-1.5">
              <Typography
                variant="labelField"
                as="dt"
                className="text-muted-foreground"
              >
                {label}
              </Typography>
              {onClick ? (
                <dd>
                  <LinkButton className="underline" onClick={onClick}>
                    {value}
                  </LinkButton>
                </dd>
              ) : (
                <Typography
                  variant="bodyCompact"
                  as="dd"
                  className={isLink ? 'text-link underline' : 'break-words text-metadata'}
                >
                  {value}
                </Typography>
              )}
            </div>
          ))}
        </dl>
      ) : (
        <DataTable
          columns={columns}
          rows={rows}
          pagination={pagination}
        />
      )}
    </Accordion>
  );
};

export default AccordionSection;
