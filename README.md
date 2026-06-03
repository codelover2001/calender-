# Grind Tracker

28-day senior SDE prep calendar with daily logging (HLD, LLD, DSA). Logs persist in the browser via `localStorage`.

## Local dev

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Deploy to Vercel

1. Push this repo to GitHub (`codelover2001/calender-`).
2. In [Vercel](https://vercel.com/new), import the repo.
3. Framework preset: **Vite** (or use the included `vercel.json`).
4. Deploy — no env vars required.

Project `.npmrc` pins the public npm registry so installs work on Vercel (not Intuit corp mirrors).

## Notes

- Data is per-browser/device (`localStorage`). Clearing site data removes logs.
- Built from the original Cursor artifact; storage was adapted for static hosting.
