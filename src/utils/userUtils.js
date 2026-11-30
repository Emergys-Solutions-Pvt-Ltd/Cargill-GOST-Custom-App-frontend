/** First letter of the first and last word of a name, upper-cased ("Julio Rossie" → "JR"). */
export const getInitials = (name = '') => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const firstInitial = words[0][0];
  const lastInitial = words.length > 1 ? words[words.length - 1][0] : '';
  return `${firstInitial}${lastInitial}`.toUpperCase();
};
