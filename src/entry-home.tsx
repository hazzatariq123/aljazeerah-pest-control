// Build-time only (vite build --ssr): renders the home page to static HTML for scripts/prerender.mjs,
// so the hero H1/image paint straight from the HTML instead of waiting for the JS bundle.
import React from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';

export const renderHome = () => renderToString(<App />);
