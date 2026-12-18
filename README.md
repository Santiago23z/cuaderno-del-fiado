# Day 1/30 — El cuaderno del fiado

*Reemplaza el cuaderno de papel donde los tenderos colombianos anotan quién les debe ("fiado") — y donde siempre se les olvida cobrar.*

## The problem

In Colombian neighborhood stores ("tiendas de barrio"), the owner tracks customer debt ("fiado") in a paper notebook. It gets lost, smudged, or the shopkeeper simply forgets to follow up. This app is that notebook, digitized.

## Features

- Home screen with the total amount owed to the store (COP format, e.g. `$ 125.000`), a search bar, and a client list sorted by balance (highest debt first), each showing "last fiado N days ago".
- Add a client (name required, optional 10-digit Colombian cellphone).
- Empty state with a "Load example" button (seeds 4-5 realistic clients) and a "add my first client" button, so the demo video always has something to show.
- Client detail screen: current balance, "Fiar" (add debt) and "Abonar" (register a payment) panels with a live-formatted amount input, optional notes, and movement history (most recent first).
- An abono can never leave the balance negative — validated on the client.
- "Collect via WhatsApp" button that opens `wa.me` with a pre-filled, friendly message.
- Edit and delete clients, with an in-app confirmation modal (no native `confirm()`/`alert()`).
- All data lives in `localStorage` under a versioned key (`fiado:v1`), wrapped in `try/catch` so the app keeps working in memory even if storage is unavailable.

## Technical detail: works offline

The app is an installable PWA that keeps working after the first visit, even with no internet connection:

- `app/manifest.ts` + generated PNG icons (via `next/og`'s `ImageResponse`) make it installable on a phone's home screen.
- A hand-written service worker (`public/sw.js`, no library) precaches the app shell, serves navigations network-first with an offline fallback to the cached shell, and serves hashed Next.js static assets (`/_next/static/`) cache-first.
- The service worker is only registered in production, from a small client component, so local development never serves stale files.

## Design

The visual language is the owner's own paper notebook ("cuaderno"), not a store sign: a squared-paper background (thin blue grid lines every 24px, `#FCFCF9` paper) with a red margin rule running down the left edge, the way every school notebook in Colombia looks. At the top sits an "etiqueta" — the white cover label every school notebook has, with ruled lines to fill in "Nombre" and "Materia" — here it reads "Cuaderno del fiado" / "Tienda: <nombre>", the store's name written big in **Patrick Hand** over its own dashed ruled line, with a pencil icon to rename it. Client rows have no cards or shadows, just hairline dividers (**Atkinson Hyperlegible** for UI text, **Patrick Hand** for names, amounts, and the store name), debt in ballpoint-blue-adjacent red and payments in green, and the "Me deben" total gets a classic double accounting underline. The owner names their own store the first time they open the app, typing it live into the label — the one bit of real motion in the whole app, besides the pen stroke that crosses out a paid-off name.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4

No extra dependencies were installed — everything runs on what `create-next-app` already provides.

## Running it

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To try the offline PWA behavior, build and run in production mode, then turn off your network after the first load:

```bash
npm run build
npm start
```

### Tests

Pure business logic (money formatting/parsing, balances, validation, WhatsApp links, date math) lives in `lib/` with zero React dependency, and is tested with Node's native test runner (no extra dependencies):

```bash
npm test
```

Demo: (coming soon)

Built with Claude Code as support.
