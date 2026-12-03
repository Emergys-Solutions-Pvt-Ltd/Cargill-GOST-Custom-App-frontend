import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { DescriptionIcon, DownloadIcon } from '@/components/icons';
import { DialogClose } from '@/components/ui/dialog';
import { getFileExtension, isImageFile } from '@/utils/fileUtils';
import Modal from './Modal';
import Button from './Button';
import Typography from './Typography';

/** Preview of one document: PDFs in a frame, images inline, other types show a "no preview" message. */
const DocumentPreview = ({ document }) => {
  const { t } = useContext(LanguageContext);

  if (document.url && getFileExtension(document.name) === 'pdf') {
    return <iframe src={document.url} title={document.name} className="h-120 w-full rounded-sm border border-border" />;
  }
  if (document.url && isImageFile(document.name)) {
    return <img src={document.url} alt={document.name} className="max-h-120 w-full object-contain" />;
  }
  return (
    <Typography variant="body" className="py-20 text-center text-muted-foreground">
      {t('previewNotAvailable')}
    </Typography>
  );
};

/**
 * "Preview Attachment" modal: file name with a download button, the document preview, and a Close button.
 * `document` is { name, url }; `onDownload(document)` runs when the download button is clicked.
 */
const DocumentViewerModal = ({ document, open, onOpenChange, onDownload }) => {
  const { t } = useContext(LanguageContext);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={t('previewAttachment')}
      size="xl"
      footer={
        <DialogClose asChild>
          <Button text={t('close')} className="w-26.75" />
        </DialogClose>
      }
    >
      {document && (
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-1.5">
              <DescriptionIcon className="size-7 shrink-0 text-primary" aria-hidden="true" />
              <Typography variant="sectionHeading" as="span" className="truncate">
                {document.name}
              </Typography>
            </div>
            <Button
              icon={<DownloadIcon />}
              variant="outline"
              color="cancel"
              aria-label={t('download')}
              className="size-8.5 shrink-0 gap-0 p-0"
              disabled={!document.url}
              onClick={() => onDownload(document)}
            />
          </div>
          <DocumentPreview document={document} />
        </div>
      )}
    </Modal>
  );
};

export default DocumentViewerModal;
