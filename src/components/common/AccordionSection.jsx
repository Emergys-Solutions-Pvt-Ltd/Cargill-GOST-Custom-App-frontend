import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { cn } from '@/lib/utils';
import Accordion from './Accordion';
import Button from './Button';
import DataTable from './DataTable';
import LinkButton from './LinkButton';
import DocumentList from './DocumentList';
import FieldGrid from './FieldGrid';
import Typography from './Typography';

// Documents shown before "Show all" (one row on desktop)
const COLLAPSED_DOCUMENT_COUNT = 3;

/**
 * Accordion with one kind of content, picked by `type`:
 * grid (label/value `fields`; a field with `onClick` renders its value as a link button), table (`columns`, `rows`, `rowKey`, `loading`, `pagination`) or documents (`documents` for DocumentList).
 */
const AccordionSection = ({
  title,
  icon,
  type,
  fields,
  columns,
  rows,
  rowKey,
  loading,
  pagination,
  documents = [],
  gridClassName = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
}) => {
  const { t } = useContext(LanguageContext);
  const [isShowingAllDocuments, setIsShowingAllDocuments] = useState(false);

  if (!['grid', 'table', 'documents'].includes(type)) {
    throw new Error(`Unsupported accordion section type: ${type}`);
  }

  const canToggleDocuments = type === 'documents' && documents.length > COLLAPSED_DOCUMENT_COUNT;
  const showAllAction = canToggleDocuments && (
    <Button
      text={isShowingAllDocuments ? t('showLess') : t('showAll', { count: documents.length })}
      className="h-auto bg-transparent p-0 text-link underline hover:bg-transparent"
      onClick={() => setIsShowingAllDocuments((isShowing) => !isShowing)}
    />
  );

  const renderDocuments = () => {
    if (documents.length === 0) {
      return (
        <Typography variant="bodySmall" className="py-2 text-center text-muted-foreground">
          {t('noAttachmentsAdded')}
        </Typography>
      );
    }
    const moreDocuments = documents.slice(COLLAPSED_DOCUMENT_COUNT);
    return (
      <>
        <DocumentList documents={documents.slice(0, COLLAPSED_DOCUMENT_COUNT)} />
        {moreDocuments.length > 0 && (
          // Slides the extra documents open / closed by animating the row height from 0 to its content height
          <div
            inert={!isShowingAllDocuments}
            className={cn(
              'grid transition-all duration-300 ease-in-out',
              isShowingAllDocuments ? 'grid-rows-expanded opacity-100' : 'grid-rows-collapsed opacity-0',
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <DocumentList documents={moreDocuments} className="pt-6" />
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <Accordion label={title} icon={icon} action={showAllAction || undefined}>
      {type === 'grid' && <FieldGrid fields={fields} className={`gap-10 ${gridClassName}`} />}
      {type === 'table' && (
        <DataTable
          columns={columns}
          rows={rows}
          rowKey={rowKey}
          loading={loading}
          pagination={pagination}
        />
      )}
      {type === 'documents' && renderDocuments()}
    </Accordion>
  );
};

export default AccordionSection;
