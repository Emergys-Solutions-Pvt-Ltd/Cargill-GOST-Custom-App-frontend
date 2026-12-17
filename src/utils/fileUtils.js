const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];

/** Lower-case extension of a file name ("Factura.PDF" → "pdf"); '' when there is none. */
export const getFileExtension = (fileName = '') => {
  const dotIndex = fileName.lastIndexOf('.');
  return dotIndex === -1 ? '' : fileName.slice(dotIndex + 1).toLowerCase();
};

/** Last part of a file path ("lsg/2026/Factura.pdf" → "Factura.pdf"). */
export const getFileName = (filePath = '') => filePath.split('/').pop();

/** File size for display (947553 → "926 KB", 2097152 → "2.0 MB"); '' when unknown. */
export const formatFileSize = (bytes) => {
  if (bytes === null || bytes === undefined) return '';
  const kilobytes = bytes / 1024;
  return kilobytes < 1024 ? `${Math.ceil(kilobytes)} KB` : `${(kilobytes / 1024).toFixed(1)} MB`;
};

/** True for file types the browser can show as an image. */
export const isImageFile = (fileName) => IMAGE_EXTENSIONS.includes(getFileExtension(fileName));
