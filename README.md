# Zena — production-ready EdgeOne site

Static frontend + **EdgeOne Pages Functions** + **KV database** for shared content.

## Architecture

```
Browser
  ├─ index.html / admin.html
  ├─ js/db.js      → load/save content
  └─ js/app.js     → UI + i18n
         │
         ▼
  GET/PUT /api/content   (edge-functions/api/content.js)
         │
         ▼
  EdgeOne KV  (namespace bound as ZENA_KV)
```

Fallback when Functions/KV are unavailable (local file open or pure static host): **localStorage**.

## Files

| Path | Role |
|------|------|
| `index.html` | Public site |
| `admin.html` | CMS / Database admin (`zena2026`) |
| `edge-functions/api/content.js` | Content API (GET public, PUT/DELETE admin) |
| `edge-functions/api/health.js` | Health + KV check |
| `js/db.js` | Client DB (API → localStorage → defaults) |
| `js/app.js` | UI |
| `supabase/schema.sql` | Optional Postgres schema |
| `edgeone.json` | Pages project hints |
| `.env.example` | `ADMIN_PASSWORD` |

## Deploy on EdgeOne (production)

### 1. Upload / Git import

Upload this folder (or connect Git) so the root contains `index.html` and `edge-functions/`.

### 2. Enable KV

1. Console → **Storage → KV** → open account if needed  
2. **Create namespace** e.g. `zena-content`  
3. Project → **KV Storage** → **Bind namespace**  
4. Set **variable name** to **`ZENA_KV`** (must match the function)

### 3. Environment variable

Project → Environment variables:

```
ADMIN_PASSWORD=your-strong-password
```

(Default in code is `zena2026` for demos — change it in production.)

### 4. Deploy

Deploy the project. After deploy:

- Site: `https://<project>.edgeone.app/`
- API: `https://<project>.edgeone.app/api/content`
- Health: `https://<project>.edgeone.app/api/health`

### 5. Admin

1. Open `/admin.html`  
2. Sign in with `ADMIN_PASSWORD`  
3. Edit hero / therapists → **Save to database**  
4. Content is written to **KV** and shown to all visitors (not only your browser)

## API

| Method | Path | Auth | Description |
|--------|------|------|-------------|
| `GET` | `/api/content` | no | Read hero + technicians |
| `PUT` | `/api/content` | `Authorization: Bearer <ADMIN_PASSWORD>` | Replace content |
| `DELETE` | `/api/content` | Bearer | Reset to defaults |
| `GET` | `/api/health` | no | `{ ok, kv, time }` |

## Optional: Supabase

If you prefer Postgres instead of KV:

1. Create a Supabase project  
2. Run `supabase/schema.sql`  
3. Wire a Function or client with `SUPABASE_URL` + keys (see EdgeOne Supabase integration docs)

The default production path for this package is **EdgeOne KV**.

## Local preview

```bash
# Simple static server (API will fall back to localStorage)
npx serve .
```

Open `http://localhost:3000` — admin saves stay in the browser until Functions + KV are live.
