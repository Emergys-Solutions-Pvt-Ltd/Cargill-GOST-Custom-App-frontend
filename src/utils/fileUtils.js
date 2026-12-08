const IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'];

/** Lower-case extension of a file name ("Factura.PDF" → "pdf"); '' when there is none. */
export const getFileExtension = (fileName = '') => {
  const dotIndex = fileName.lastIndexOf('.');
  return dotIndex === -1 ? '' : fileName.slice(dotIndex + 1).toLowerCase();
};

/** Last part of a file path ("lsg/2026/Factura.pdf" → "Factura.pdf"). */
export const getFileName = (filePath = '') => filePath.split('/').pop();

/** True for file types the browser can show as an image. */
export const isImageFile = (fileName) => IMAGE_EXTENSIONS.includes(getFileExtension(fileName));
