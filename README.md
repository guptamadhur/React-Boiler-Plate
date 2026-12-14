# Next.js React Boilerplate

A server-rendered React starter using Next.js App Router, React 19, and TypeScript. It includes a web app manifest, icons, and a service worker for installability and offline page caching.

## Requirements

- Node.js 20.9 or newer (Node.js 24 is selected in `.nvmrc`)
- npm

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint with the Next.js recommended rules |
| `npm run typecheck` | Check TypeScript types |

## Routes

- `/` — Home
- `/about` — About

Routes live under `src/app`. Shared layout and metadata are in `src/app/layout.tsx`; public PWA assets are in `public`.

This app uses server-side rendering and requires a Node.js-capable deployment host. The former GitHub Pages deployment script was removed because GitHub Pages does not run the Next.js server.

## License

MIT © Madhur Gupta
