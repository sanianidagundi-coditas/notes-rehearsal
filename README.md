# Notes app

A small notes app: an Express API (`apps/api`, port 3001) and a React web app (`apps/web`, port 5173).

```bash
pnpm install
pnpm test     # all tests
pnpm dev      # API on :3001, web on :5173 (proxies /api to the API)
```

## API

- `GET /api/notes` lists notes
- `POST /api/notes` with `{ "title": "..." }` creates a note
