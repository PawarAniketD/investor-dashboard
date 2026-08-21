# Investor Dashboard

A frontend-only investor/corporate dashboard built with React and React Router. All backend behavior (data fetching, filtering, sorting, pagination) is simulated on the client — there is no real API.

## Live Demo
[Add your Vercel URL here after deploying]

## Tech Stack
- React 18
- React Router v6 (client-side routing)
- Vite (build tool / dev server)
- Plain CSS (no UI framework)

## Architecture

The project follows a feature-layered structure so UI, data-fetching, and business logic never mix in the same file:

```
src/
├── data/        → static mock datasets (deals, investors)
├── services/    → simulated API layer (delay + filter + sort + pagination)
├── hooks/       → reusable stateful logic (debounce, data fetching, localStorage)
├── utils/       → pure helper functions (formatting, scoring)
├── context/     → global state shared across routes (saved/interested deals)
├── components/  → small reusable UI pieces (cards, badges, nav)
└── pages/       → one file per route, composed from the layers above
```

**Why this separation:** UI components never contain business logic. A page like
`DealExplorer.jsx` only manages local UI state (search input, filter selections) and
calls a hook; the hook calls a service; the service holds the actual filtering/sorting
rules. This means the filtering logic could be swapped for a real API call later by
changing only `services/dealService.js` — no page or component would need to change.

## Data Flow

1. **Mock data** (`data/mockDeals.js`, `data/mockInvestors.js`) acts as the "database" —
   generated once at module load.
2. **Service layer** (`services/dealService.js`) is the only place allowed to read from
   mock data. It exposes async functions (`getDeals`, `getDealById`) that return
   Promises, add an artificial delay (~300–500ms) to mimic network latency, and apply
   filtering, sorting, and pagination before returning results.
3. **Hooks** (`hooks/useDeals.js`) call the service inside a `useEffect`, track
   `loading` / `error` / `data` state, and handle race conditions (ignoring stale
   responses if the user changes filters again before the previous request resolves).
4. **Pages** call the hook and render based on its state (loading spinner → error
   message → empty state → results).
5. **Context** (`context/InvestmentsContext.jsx`) holds cross-page state — which deals
   the user has saved — backed by `localStorage` via `useLocalStorage`, so it persists
   across page refreshes and is accessible from any route without prop drilling.

Data flows one direction: **mock data → service → hook → page → UI**. No component
writes back into mock data directly.

## Optimization Strategies

- **Debounced search** (`useDebouncedValue`) — the search input only triggers a
  "network" call 400ms after the user stops typing, avoiding a request per keystroke.
- **`useMemo` for derived/expensive values** — filter objects and the recommendation
  scoring calculation (`scoreDeal`) are memoized so they're only recomputed when their
  actual dependencies change, not on every render.
- **`useCallback` for stable function references** — `toggleInterest` in
  `InvestmentsContext` is memoized so components consuming it don't re-render
  unnecessarily.
- **Pagination over rendering everything at once** — the deal explorer fetches and
  renders 8 deals per page instead of all 40+ at once.
- **Cancellation of stale requests** — hooks use a `cancelled` flag inside `useEffect`
  cleanup so a slow, outdated request can't overwrite the result of a newer one.
- **Route-based code separation** — each page is its own file, keeping components small
  and making it straightforward to lazy-load routes later with `React.lazy` if the app
  grows.

## Running Locally

```bash
npm install
npm run dev
```

## Building for Production

```bash
npm run build
npm run preview
```

## Known Simplifications

This was intentionally kept simple and readable rather than maximally "enterprise":
- Global state uses React Context instead of Redux Toolkit — sufficient at this scale.
- No data visualization library — summary stats are shown as lists instead of charts.
- No virtualization/lazy loading — dataset size (40 deals) doesn't require it.
