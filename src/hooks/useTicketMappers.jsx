import { useContext } from 'react';
import { LanguageContext } from '@/context/LanguageContext';
import { formatDate } from '@/utils/dateUtils';
import { formatFileSize } from '@/utils/fileUtils';
import { formatFieldValue } from '@/utils/ticketDetailsUtils';
import { CheckIcon } from '@/components/icons';

/** Turns ticket API data into RequestDetails fields, columns, history and documents, in the active language. */
export const useTicketMappers = () => {
  const { t, language } = useContext(LanguageContext);

  /** `fieldList` is [{ labelKey, apiKey, format }]; an entry without `apiKey` is a link that calls `openBankAccount` */
  const toFields = (fieldList, details, openBankAccount) =>
    fieldList.map(({ labelKey, apiKey, format }) =>
      apiKey
        ? { label: t(labelKey), value: formatFieldValue(details[apiKey], format, language) }
        : { label: t(labelKey), value: t('viewAccountDetails'), onClick: openBankAccount },
    );

  const renderCell = (value, format) => {
    if (format !== 'check') return formatFieldValue(value, format, language);
    return value ? <CheckIcon className="size-4" aria-label={t('yes')} /> : '-';
  };

  /** `columnList` is [{ labelKey, apiKey, format }]; format 'check' shows a tick for true */
  const toColumns = (columnList) =>
    columnList.map(({ labelKey, apiKey, format }) => ({
      key: apiKey,
      header: t(labelKey),
      sortable: false,
      render: (row) => renderCell(row[apiKey], format),
    }));

  // History rows have no id, so the position (already newest first) is used
  const toHistory = (history) =>
    history.map(({ action, createdByName, createdDate }, index) => ({
      id: index,
      description: action,
      user: createdByName,
      changedAt: createdDate,
    }));

  // Daily Action Entries calls the size `fileSize`, the other modules `size`
  const toDocuments = (attachments) =>
    attachments.map(({ attachmentId, fileName, size, fileSize, createdDate }) => ({
      id: attachmentId,
      name: fileName ?? '',
      size: formatFileSize(size ?? fileSize),
      date: createdDate ? formatDate(new Date(createdDate), language) : '',
    }));

  return { toFields, toColumns, toHistory, toDocuments };
};
