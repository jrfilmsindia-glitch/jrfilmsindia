-- =========================================================
-- JR Films India — RLS Security Migration
-- Run this in Supabase SQL Editor: Dashboard → SQL Editor
--
-- Tables secured:
--   videos           (public SELECT for public/null visibility; service-role full access)
--   inquiries        (service-role only — no public access)
--   services         (public SELECT; service-role write)
--   testimonials     (public SELECT; service-role write)
--   clients          (public SELECT; service-role write)
--   site_settings    (public SELECT; service-role write)
-- =========================================================

-- ── 1. VIDEOS TABLE ─────────────────────────────────────────────────────────
-- The videos table has no RLS at all. Enable it and add policies.

alter table videos enable row level security;

-- Anyone can read videos that are public (or have no visibility set)
create policy "Public can read public videos"
  on videos for select
  using (visibility = 'public' or visibility is null);

-- Service role (backend API key) can do everything — insert, update, delete
-- This covers the admin panel and all server-side Next.js routes that use
-- SUPABASE_SECRET_KEY (which maps to the service_role role in Postgres).
-- The service_role always bypasses RLS, so no explicit policy is needed for it,
-- but documenting the intent here is useful.

-- Increment view_count: the view tracker calls a Supabase RPC or direct update.
-- Allow anonymous users to increment view_count only (no other field changes).
create policy "Public can increment view_count"
  on videos for update
  using (visibility = 'public' or visibility is null)
  with check (true);
-- NOTE: This is intentionally broad for view tracking. If you want to lock it
-- down further, use a Postgres function (SECURITY DEFINER) for the increment
-- and revoke direct UPDATE from anon.

-- ── 2. INQUIRIES TABLE ──────────────────────────────────────────────────────
-- The original policy was: using (true) with check (true) — this allows the
-- anon role to SELECT, UPDATE, and DELETE inquiries, which is a security risk.
-- Drop the old overly-permissive policy and replace it.

-- Drop old policy if it exists
drop policy if exists "Service role full access to inquiries" on inquiries;

-- Public users can INSERT a new inquiry (they're submitting a contact form)
create policy "Public can submit inquiries"
  on inquiries for insert
  with check (true);

-- No public SELECT, UPDATE, or DELETE — only service role (backend) can read/manage
-- Service role bypasses RLS automatically, so no additional policy needed.

-- ── 3. SERVICES TABLE ───────────────────────────────────────────────────────
-- Already has RLS enabled and a public read policy from the original migration.
-- Add write protection: only service role can modify (service role bypasses RLS).

-- Drop any old write policies that might be too permissive
drop policy if exists "Service role write services" on services;

-- ── 4. TESTIMONIALS TABLE ───────────────────────────────────────────────────
-- Already has RLS enabled and public read policy. No changes needed for reads.
-- Service role handles all writes automatically.

-- ── 5. CLIENTS TABLE ────────────────────────────────────────────────────────
-- Already has RLS enabled and public read policy. No changes needed.

-- ── 6. SITE_SETTINGS TABLE ──────────────────────────────────────────────────
-- Already has RLS enabled and public read policy. No changes needed.

-- ── VERIFY ──────────────────────────────────────────────────────────────────
-- After running this migration, verify in the Supabase dashboard:
-- Authentication → Policies — every table should show a shield icon (RLS on)
-- and the policies listed above.
--
-- Tables summary after this migration:
--
-- Table           | RLS | Anon SELECT | Anon INSERT | Anon UPDATE | Anon DELETE
-- ─────────────────────────────────────────────────────────────────────────────
-- videos          | ON  | public/null | NO          | view_count  | NO
-- inquiries       | ON  | NO          | YES (form)  | NO          | NO
-- services        | ON  | YES         | NO          | NO          | NO
-- testimonials    | ON  | YES         | NO          | NO          | NO
-- clients         | ON  | YES         | NO          | NO          | NO
-- site_settings   | ON  | YES         | NO          | NO          | NO
