import { useContext, useState } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { DownloadIcon, VisibilityIcon } from '@/components/icons';
import { getFileExtension } from '@/utils/fileUtils';
import { cn } from '@/lib/utils';
import Button from './Button';
import Typography from './Typography';
import DocumentViewerModal from './DocumentViewerModal';

// File-type chip colors; any other type uses the neutral style
const FILE_TYPE_STYLES = {
  pdf: 'bg-badge-error text-badge-error-foreground',
  png: 'bg-badge-info text-badge-info-foreground',
  jpg: 'bg-badge-info text-badge-info-foreground',
  jpeg: 'bg-badge-info text-badge-info-foreground',
  xlsx: 'bg-badge-success text-badge-success-foreground',
  xls: 'bg-badge-success text-badge-success-foreground',
};

/** Starts a browser download of the document's file. */
const downloadDocument = (document) => {
  const link = window.document.createElement('a');
  link.href = document.url;
  link.download = document.name;
  link.click();
};

/**
 * Grid of document cards (type chip, name, size • date, view and download buttons).
 * `documents` is [{ id, name, size, date, url }]. View opens the document in DocumentViewerModal.
 */
const DocumentList = ({ documents, className }) => {
  const { t } = useContext(LanguageContext);
  const [viewedDocument, setViewedDocument] = useState(null);

  return (
    <>
      <ul className={cn('grid grid-cols-1 gap-x-9 gap-y-6 md:grid-cols-2 xl:grid-cols-3', className)}>
        {documents.map((document) => {
          const extension = getFileExtension(document.name);
          return (
            <li key={document.id} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
              <span
                className={cn(
                  'flex size-9 shrink-0 items-center justify-center rounded-xs',
                  FILE_TYPE_STYLES[extension] ?? 'bg-muted text-muted-foreground',
                )}
              >
                <Typography variant="fileType">{extension.toUpperCase()}</Typography>
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <Typography variant="bodyCompact" className="truncate text-heading">
                  {document.name}
                </Typography>
                <Typography variant="bodySmall" className="flex items-center gap-1.5 text-muted-foreground">
                  {document.size}
                  <span className="size-1 rounded-full bg-disabled" aria-hidden="true" />
                  {document.date}
                </Typography>
              </div>
              <Button
                icon={<VisibilityIcon />}
                variant="outline"
                color="cancel"
                aria-label={t('view')}
                className="size-8 shrink-0 gap-0 border-transparent p-0 text-muted-foreground"
                onClick={() => setViewedDocument(document)}
              />
              <Button
                icon={<DownloadIcon />}
                variant="outline"
                color="cancel"
                aria-label={t('download')}
                className="size-8 shrink-0 gap-0 border-transparent p-0 text-muted-foreground"
                disabled={!document.url}
                onClick={() => downloadDocument(document)}
              />
            </li>
          );
        })}
      </ul>

      <DocumentViewerModal
        document={viewedDocument}
        open={viewedDocument !== null}
        onOpenChange={(isOpen) => !isOpen && setViewedDocument(null)}
        onDownload={downloadDocument}
      />
    </>
  );
};

export default DocumentList;
