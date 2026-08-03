# Merge into existing zenaone frontend

Your folder currently needs a real Next app UI. If you still have the original UI elsewhere (backup, git history, another folder), restore it first.

## Copy these into G:\Disk 1\zena2\zenaone

```
app\api\          → merge into app\api\
lib\store.ts
lib\auth.ts
lib\cors.ts
lib\api.ts        (optional client helpers)
types\index.ts
data\seed.json
```

## Do NOT overwrite

- Your `app\page.tsx`, components, styles
- Your `package.json` (must keep `"build": "next build"`)

## Wire frontend to API (examples)

```ts
// list therapists
const res = await fetch("/api/therapists");
const { data } = await res.json();

// create booking
await fetch("/api/bookings", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    therapistId, customerName, customerPhone,
    service, scheduledAt, address, notes,
  }),
});
```

## package.json scripts must include

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start"
}
```

## Required folders for Next build

```
app\page.tsx
app\layout.tsx
package.json  (with next dependency)
```

If `dir app` only shows `api`, the UI was deleted — restore from backup or use zenaone-enhanced.zip as the full project.
