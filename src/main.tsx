import {createRoot, hydrateRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Keep the prerendered content markup so the first React render reproduces it exactly (no flash / CLS).
const pre = document.querySelector<HTMLElement>('[data-prerendered]');
if (pre) {
  window.__PRERENDERED__ = {
    path: pre.dataset.prerendered || '',
    html: pre.innerHTML,
    title: document.title,
    description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content || '',
  };
}

const rootEl = document.getElementById('root')!;
const ssrHome = rootEl.dataset.ssr === 'home' && location.pathname === '/';

let mounted = false;
const mount = () => {
  if (mounted) return;
  mounted = true;
  if (ssrHome) {
    // home HTML was rendered at build time: attach to it instead of re-drawing
    hydrateRoot(rootEl, <App />, {
      onRecoverableError: (e) => {
        if (import.meta.env.DEV) console.warn('hydration', e);
      },
    });
  } else {
    createRoot(rootEl).render(<App />);
  }
};

if (pre || ssrHome) {
  // The page is already complete HTML: let the browser paint it (hero image, H1) first,
  // then start React once the page has loaded, the user interacts, or after 3.5s at the latest.
  const idle = (fn: () => void) =>
    typeof window.requestIdleCallback === 'function' ? window.requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 1);
  const start = () => idle(mount);
  if (document.readyState === 'complete') start();
  else window.addEventListener('load', start, { once: true });
  window.setTimeout(mount, 3500);
  for (const ev of ['pointerdown', 'keydown', 'touchstart'] as const) {
    window.addEventListener(ev, mount, { once: true, passive: true });
  }
} else {
  mount();
}
