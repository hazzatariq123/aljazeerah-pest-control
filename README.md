# Al Jazeerah Pest Control website

React 19 + Vite 8 + Tailwind 4. Every page is pre-rendered to static HTML.

## Run it

You need [Node.js](https://nodejs.org/) 24 or newer.

```
npm install
npm run dev
```

Open the address shown in the terminal.

## Build the live site

```
npm run build
```

The finished site is written to `dist/`. Upload everything inside it, including the hidden `.htaccess` file.

## Where things are

- `src/components/` – home page sections, menu, footer
- `src/content/` – templates for service, location and blog pages
- `public/content/` – the text of each page (JSON)
- `public/assets/` – photos and videos

The tracking tags (Google Tag Manager, Meta Pixel, Traffic Central) are in `index.html`. Remove them before you publish a copy on another domain, otherwise its visits are counted in this business's accounts.
