// Main phone / WhatsApp number, used by every Call and WhatsApp button on the site. Edit here only.
export const PHONE_DISPLAY = '055 720 7420';
export const PHONE_TEL = '+971557207420';
export const WHATSAPP_NUMBER = '971557207420';

/** WhatsApp chat link with a ready message; `topic` names the page or service the visitor came from */
export const waHref = (topic?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    topic ? `Hello Al Jazeerah, I need help with: ${topic}` : 'Hello Al Jazeerah, I need pest control / cleaning service.'
  )}`;

export const WHATSAPP_ICON_PATH =
  'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35ZM12.04 21.5a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.95-3.48-.22-.36a9.42 9.42 0 0 1-1.45-5.03c0-5.21 4.25-9.45 9.47-9.45a9.4 9.4 0 0 1 6.69 2.78 9.39 9.39 0 0 1 2.77 6.68c0 5.22-4.25 9.45-9.46 9.45Zm8.05-17.5A11.3 11.3 0 0 0 12.04.67C5.77.67.66 5.77.66 12.04c0 2 .52 3.96 1.52 5.69L.57 23.33l5.73-1.5a11.33 11.33 0 0 0 5.73 1.46c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04Z';
