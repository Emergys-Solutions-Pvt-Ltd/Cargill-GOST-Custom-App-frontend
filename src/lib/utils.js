import { createCn } from 'cn/config';

// Custom font sizes from the @theme block in index.css; without this, cn treats them as colors and drops them next to a text color.
export const cn = createCn({
  extend: { classGroups: { 'font-size': [{ text: ['login-title', 'login-hero', 'description', 'footer', '3xs'] }] } },
});
