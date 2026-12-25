import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from './ContactButtons';

const KEY = 'pendingWhatsApp';

/** The browser blocked the WhatsApp tab: keep the filled-in message for the thank-you page. */
export const savePendingWhatsApp = (url: string) => {
  try {
    sessionStorage.setItem(KEY, url);
  } catch {
    /* storage unavailable: the thank-you page still shows the normal contact buttons */
  }
};

const readPending = () => {
  try {
    const url = sessionStorage.getItem(KEY);
    return url?.startsWith('https://wa.me/') ? url : null;
  } catch {
    return null;
  }
};

/**
 * Opens the saved WhatsApp message shortly after /thank-you/ loads, so the form conversion is recorded first.
 * It is a button, not a link: analytics tools log link URLs, and this one holds the visitor's name and phone.
 */
export const PendingWhatsApp: React.FC = () => {
  const [url] = useState(readPending);
  useEffect(() => {
    if (!url) return;
    const id = window.setTimeout(() => {
      sessionStorage.removeItem(KEY);
      window.location.assign(url);
    }, 3000);
    return () => window.clearTimeout(id);
  }, [url]);
  if (!url) return null;
  return (
    <div className="bg-[#EAF7E6] px-5 pt-24 lg:pt-32 pb-6 text-center">
      <p className="text-[15px] text-[#14201A] mb-3">Opening WhatsApp with your details. Please press send there.</p>
      <button
        type="button"
        onClick={() => window.location.assign(url)}
        className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-full bg-[#25D366] text-[#07251B] text-sm font-bold cursor-pointer"
      >
        <WhatsAppIcon className="w-5 h-5" />
        Open WhatsApp
      </button>
    </div>
  );
};
