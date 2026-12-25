import { WHATSAPP_ICON_PATH, waHref } from './contact.ts';

const esc = (v: string) => v.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/** green WhatsApp pill with a message that names the page */
export const waBtn = (topic?: string, label = 'WhatsApp') =>
  `<a href="${esc(waHref(topic))}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#25D366] hover:bg-[#1EBE5A] text-[#062118] text-sm font-bold whitespace-nowrap"><svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4" aria-hidden="true"><path d="${WHATSAPP_ICON_PATH}"/></svg>${esc(label)}</a>`;
