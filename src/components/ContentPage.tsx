import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import {
  contentFileFor,
  notFoundHtml,
  renderContentHtml,
  type ContentData,
  type ManifestEntry,
} from '../content/renderContent';

// HTML that scripts/prerender.mjs baked into this URL's index.html (captured in main.tsx before React mounts)
declare global {
  interface Window {
    __PRERENDERED__?: { path: string; html: string; title: string; description: string };
  }
}

let manifestPromise: Promise<ManifestEntry[]> | null = null;
export const loadManifest = () => {
  if (!manifestPromise) {
    manifestPromise = fetch('/content/index.json')
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => {
        manifestPromise = null;
        return [];
      });
  }
  return manifestPromise;
};

/** the URL first opened in this tab (read once, before any in-app navigation) */
const FIRST_PATH = typeof window === 'undefined' ? '' : `${window.location.pathname.toLowerCase().replace(/\/$/, '')}/`;
/** true when the server answered that first URL with 404.html */
const served404 = (path: string) => window.__PRERENDERED__?.path === '/404/' && path === FIRST_PATH;

const setMeta = (title: string, description: string) => {
  if (title) document.title = title;
  const m = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (m && description) m.content = description;
};

interface ContentPageProps {
  path: string;
}

export const ContentPage: React.FC<ContentPageProps> = ({ path }) => {
  const pre = window.__PRERENDERED__;
  const [html, setHtml] = useState<string | null>(() => (pre && pre.path === path ? pre.html : null));
  const [notFound, setNotFound] = useState(() => served404(path));

  useEffect(() => {
    if ((pre && pre.path === path) || served404(path)) {
      // first paint already matches the prerendered markup
      return;
    }
    let cancelled = false;
    setHtml(null);
    setNotFound(false);
    Promise.all([
      fetch(contentFileFor(path)).then((r) => {
        if (!r.ok) throw new Error('404');
        return r.json() as Promise<ContentData>;
      }),
      loadManifest(),
    ])
      .then(([data, manifest]) => {
        if (cancelled) return;
        const entry = manifest.find((m) => m.p === path);
        if (entry?.k && data.kind !== 'listing') data.kind = entry.k;
        setHtml(renderContentHtml(data, manifest));
        setMeta(data.title, data.description);
      })
      .catch(() => {
        if (cancelled) return;
        setNotFound(true);
        document.title = 'Page Not Found | Al Jazeerah Pest Control';
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  const [box, setBox] = useState<LightboxState | null>(null);
  const onLightboxClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const play = (e.target as HTMLElement).closest<HTMLButtonElement>('button[data-play-video]');
    if (play) {
      const v = document.createElement('video');
      v.src = play.dataset.playVideo || '';
      v.controls = true;
      v.autoplay = true;
      v.playsInline = true;
      v.className = 'block w-full aspect-[4/5] object-cover bg-[#0B2A1E]';
      v.setAttribute('aria-label', play.getAttribute('aria-label')?.replace(/^Play video: /, '') || 'Job video');
      play.replaceWith(v);
      v.play().catch(() => {});
      return;
    }
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-lightbox]');
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    const all = Array.from(e.currentTarget.querySelectorAll<HTMLAnchorElement>(`a[data-lightbox="${a.dataset.lightbox}"]`));
    setBox({
      items: all.map((x) => ({ src: x.getAttribute('href') || '', caption: x.dataset.caption || '' })),
      i: Math.max(0, all.indexOf(a)),
    });
  };

  if (notFound) return <div dangerouslySetInnerHTML={{ __html: notFoundHtml() }} />;

  if (html === null) {
    return <div className="min-h-[100svh] bg-[#04281A]" aria-busy="true" />;
  }

  return (
    <>
      <div data-content-path={path} onClick={onLightboxClick} dangerouslySetInnerHTML={{ __html: html }} />
      {box && <Lightbox box={box} setBox={setBox} />}
    </>
  );
};

type LightboxState = { items: { src: string; caption: string }[]; i: number };

/** Full-size photo viewer for gallery tiles (<a data-lightbox href=full.webp data-caption>) */
const Lightbox: React.FC<{ box: LightboxState; setBox: (b: LightboxState | null) => void }> = ({ box, setBox }) => {
  const n = box.items.length;
  const go = useCallback((d: number) => setBox({ ...box, i: (box.i + d + n) % n }), [box, n, setBox]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBox(null);
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [go, setBox]);
  const item = box.items[box.i];
  const btn =
    'w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0';
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[60] bg-[#03170F]/95 flex flex-col"
      onClick={() => setBox(null)}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white/80 text-sm tabular-nums">
        <span>
          {box.i + 1} / {n}
        </span>
        <button type="button" aria-label="Close photo viewer" className={btn} onClick={() => setBox(null)}>
          <X className="w-5 h-5" />
        </button>
      </div>
      <div className="flex-1 min-h-0 flex items-center justify-center gap-2 sm:gap-4 px-2 sm:px-4" onClick={(e) => e.stopPropagation()}>
        <button type="button" aria-label="Previous photo" className={btn} onClick={() => go(-1)}>
          <ChevronLeft className="w-6 h-6" />
        </button>
        <img
          key={item.src}
          src={item.src}
          alt={item.caption}
          className="max-h-full max-w-[calc(100%-112px)] sm:max-w-[calc(100%-128px)] object-contain rounded-xl select-none"
        />
        <button type="button" aria-label="Next photo" className={btn} onClick={() => go(1)}>
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
      <p className="px-5 py-4 text-center text-white/85 text-sm sm:text-[15px] pb-safe">{item.caption}</p>
    </div>
  );
};
