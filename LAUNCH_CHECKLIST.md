# Hikayatul Kifaah — Production Launch Checklist

Use this checklist before cutting over to production or handing over the live KIIFAH Digital Archive.

## 1. Environment Variables
Set the following variables in Vercel (Project Settings → Environment Variables):
- `VITE_SUPABASE_URL` — Supabase project URL
- `VITE_SUPABASE_ANON_KEY` — Supabase public `anon` key (NEVER expose `service_role` key in frontend env vars)

## 2. Supabase Database Migrations
Run all migrations in `supabase/migrations/` in chronological order against the production database:
1. `0001_...` through `0005_...` (core schema, auth profiles, divisions, members, activities, journal, timeline, albums, memory wall, RLS)
2. `0006_cms_admin_rbac_audit.sql` (CMS admin RBAC enforcement & `audit_logs` table)

Verify RLS is enabled on **every** public table and `audit_logs` is restricted to admin roles.

## 3. Supabase Authentication Configuration
- Enable **Email/Password** provider in Supabase Auth.
- Set **Site URL** to `https://hikayatulkifaah.vercel.app`.
- Add redirect URLs for `/dashboard` and `/login`.
- Disable public signups if the chronicle is invite-only for committee members.

## 4. Storage Buckets
Confirm the following buckets exist with appropriate RLS policies:
- `journal-media`
- `activity-media`
- `member-avatars`
- `chronicle-private` (private; served only via signed URLs)

## 5. First Super Admin Provisioning
1. Create the initial committee lead account in Supabase Auth.
2. Update their row in `profiles` to set `role = 'super_admin'`.
3. Sign in at `/login` and verify access to `/admin`, `/admin/export`, and `/admin/settings`.

## 6. Deployment & SPA Routing (Vercel)
- Confirm `vercel.json` rewrites all non-file routes to `/index.html` so deep links (`/journey`, `/achievements`, `/admin/export`) resolve cleanly.
- Trigger a production build (`npm run build`) and verify zero errors.

## 7. Domain & SEO Verification
- Verify `https://hikayatulkifaah.vercel.app/robots.txt` blocks `/admin`, `/submit`, `/login`.
- Verify `https://hikayatulkifaah.vercel.app/sitemap.xml` lists public chronicle routes.
- Test Open Graph preview card using a social link debugger.

## 8. Backups & Monitoring
- Enable Supabase automated daily backups (and PITR if on Pro plan).
- Schedule monthly storage bucket snapshots for original documentary photography.
- Periodically download a JSON snapshot from `/admin/export`.

## 9. Post-Launch Smoke Test
- [ ] Login / Logout flow
- [ ] Dashboard entrance & `ENTER THE JOURNEY` navigation
- [ ] Journey 5-chapter map, timeline, and milestone modal
- [ ] Achievements page progress & modal
- [ ] People directory search, division filter, and member detail
- [ ] Journal & Archive masonry, filters, and fullscreen lightbox
- [ ] Memory Wall submission & Admin moderation
- [ ] Admin CMS CRUD, Media Library safe-delete, and `/admin/export`
- [ ] Custom `/403` and `/404` error pages

## 10. End-of-Mandate Archive Mode Activation
When the four-month committee period concludes:
1. Upload the final group photograph and recap video in `/admin/media`.
2. In `/admin/settings`, set `legacy` visibility to `available` and enable `archive_mode = true`.
3. Export a final preservation bundle from `/admin/export`.
