# Finish Media — Supabase Setup

Run these once per project, in order, in the Supabase Dashboard
(SQL Editor → New query):

1. `schema.sql` — creates all `fm_*` tables, indexes, triggers, and RLS.
   Idempotent: safe to re-run.
2. `seed.sql` — imports the roster from the WordPress export
   (12 talents, 9 events, 2 promotions, 7 gallery items) plus the
   required `fm_settings` row. Re-runnable via `ON CONFLICT`.

## Regenerating the seed

The seed is generated from `../finishmedia-wp-export.json`:

```bash
node scripts/sync-wp-export.mjs
```

This rewrites `supabase/seed.sql` only. Pass `--sync-data` to also
regenerate the fallback data in `app/data/finishmedia.ts`.

## Access model

All reads and writes go through the Next.js API routes using the
`SUPABASE_SERVICE_ROLE` key, which bypasses RLS. RLS is enabled on every
table with no anon policies, so no direct client access is possible.
