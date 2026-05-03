# Plan: Hello World Timestamp App

A single-page Vite + React app that displays "Hello World" and a live timestamp that updates every second.

## User Flows

1. User opens the app in a browser.
2. The page shows a "Hello World" heading and the current date/time.
3. The timestamp refreshes every second automatically.

## Data Model

None. No database required.

## Key Technical Decisions

- Use `useState` + `useEffect` with `setInterval` to update the timestamp every 1000ms.
- Clear the interval on component unmount to avoid memory leaks.
- Single `index` route — no routing library needed.
- Vite + React scaffold as provided by the project.

## Implementation Tasks

### Phase 1: UI

- [ ] Update `src/App.tsx` (or `src/main.tsx` / root component) to render:
  - An `<h1>Hello World</h1>` heading.
  - A `<p>` or `<time>` element showing `new Date().toLocaleString()`.
- [ ] Add a `useEffect` that sets up a `setInterval` (1000ms) calling `setTimestamp(new Date())` and returns a cleanup that calls `clearInterval`.

### Phase 2: Styling (minimal)

- [ ] Center the content on the page with basic CSS (flexbox on `body` or a wrapper `div`).

### Phase 3: Build & Verify

- [ ] Run `npm run build` (or `vite build`) and confirm it succeeds with no errors.

### Phase 4: README

- [ ] Add or update `README.md` with a one-liner describing the app and `npm run dev` instructions.
