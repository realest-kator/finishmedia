-- ════════════════════════════════════════════════════════════════
-- FINISH MEDIA — SUPABASE SCHEMA
-- Run once in the Supabase SQL Editor (Dashboard → SQL Editor → New query).
-- Fully idempotent: safe to re-run.
-- All application access goes through the Next.js API routes using the
-- service-role key, so RLS is enabled with no public policies.
-- ════════════════════════════════════════════════════════════════

-- ── updated_at trigger ─────────────────────────────────────────
CREATE OR REPLACE FUNCTION public.fm_touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ── 1. TALENTS ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_talents (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                TEXT NOT NULL UNIQUE,
  name                TEXT NOT NULL,
  sector              TEXT,
  card_tagline        TEXT,
  profile_subtitle    TEXT,
  spotify_url         TEXT,
  audio_embed_url     TEXT,
  instagram_url       TEXT,
  twitter_url         TEXT,
  youtube_url         TEXT,
  booking_email       TEXT,
  booking_cta_type    TEXT NOT NULL DEFAULT 'default'
                      CHECK (booking_cta_type IN ('default', 'custom')),
  custom_booking_link TEXT,
  cover_image         TEXT,
  categories          TEXT[] NOT NULL DEFAULT '{}',
  status              TEXT NOT NULL DEFAULT 'draft'
                      CHECK (status IN ('draft', 'published', 'archived')),
  sort_order          INT NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS fm_talents_touch ON public.fm_talents;
CREATE TRIGGER fm_talents_touch BEFORE UPDATE ON public.fm_talents
  FOR EACH ROW EXECUTE FUNCTION public.fm_touch_updated_at();

CREATE INDEX IF NOT EXISTS fm_talents_status_idx ON public.fm_talents (status);
CREATE INDEX IF NOT EXISTS fm_talents_sort_idx  ON public.fm_talents (sort_order);

-- ── 2. EVENTS ───────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_events (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                TEXT NOT NULL UNIQUE,
  title               TEXT NOT NULL,
  event_date          TIMESTAMPTZ,
  venue_name          TEXT,
  location_city       TEXT,
  description         TEXT,
  body_html           TEXT,
  cover_image         TEXT,
  ticket_url          TEXT,
  ticket_status       TEXT NOT NULL DEFAULT 'available'
                      CHECK (ticket_status IN ('available', 'sold_out')),
  event_price         TEXT,
  dress_code          TEXT,
  google_map_location TEXT,
  performing_talent   TEXT[] NOT NULL DEFAULT '{}',
  status              TEXT NOT NULL DEFAULT 'draft'
                      CHECK (status IN ('draft', 'upcoming', 'past', 'cancelled')),
  sort_order          INT NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS fm_events_touch ON public.fm_events;
CREATE TRIGGER fm_events_touch BEFORE UPDATE ON public.fm_events
  FOR EACH ROW EXECUTE FUNCTION public.fm_touch_updated_at();

CREATE INDEX IF NOT EXISTS fm_events_status_idx ON public.fm_events (status);
CREATE INDEX IF NOT EXISTS fm_events_date_idx   ON public.fm_events (event_date);

-- ── 3. PROMOTIONS ───────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_promotions (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug            TEXT NOT NULL UNIQUE,
  title           TEXT NOT NULL,
  excerpt         TEXT,
  cover_image     TEXT,
  promotion_type  TEXT NOT NULL DEFAULT 'other'
                  CHECK (promotion_type IN
                    ('single', 'album_release', 'event_tour', 'merchandise', 'other')),
  button_text     TEXT,
  external_url    TEXT,
  spotify_url     TEXT,
  audio_embed_url TEXT,
  show_in_hero    BOOLEAN NOT NULL DEFAULT FALSE,
  status          TEXT NOT NULL DEFAULT 'draft'
                  CHECK (status IN ('active', 'draft', 'expired')),
  sort_order      INT NOT NULL DEFAULT 0,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS fm_promotions_touch ON public.fm_promotions;
CREATE TRIGGER fm_promotions_touch BEFORE UPDATE ON public.fm_promotions
  FOR EACH ROW EXECUTE FUNCTION public.fm_touch_updated_at();

CREATE INDEX IF NOT EXISTS fm_promotions_status_idx ON public.fm_promotions (status);

-- ── 4. GALLERY ──────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_gallery (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       TEXT,
  image_url   TEXT NOT NULL,
  video_url   TEXT,
  video_embed TEXT,
  category    TEXT NOT NULL DEFAULT 'events',
  sort_order  INT NOT NULL DEFAULT 0,
  active      BOOLEAN NOT NULL DEFAULT TRUE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS fm_gallery_touch ON public.fm_gallery;
CREATE TRIGGER fm_gallery_touch BEFORE UPDATE ON public.fm_gallery
  FOR EACH ROW EXECUTE FUNCTION public.fm_touch_updated_at();

CREATE INDEX IF NOT EXISTS fm_gallery_active_idx ON public.fm_gallery (active);

-- ── 5. BLOG POSTS ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_blog_posts (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         TEXT NOT NULL UNIQUE,
  title        TEXT NOT NULL,
  excerpt      TEXT,
  cover_image  TEXT,
  content      JSONB NOT NULL DEFAULT '[]',
  category     TEXT,
  author       TEXT,
  published_at TIMESTAMPTZ,
  status       TEXT NOT NULL DEFAULT 'draft'
               CHECK (status IN ('published', 'draft', 'archived')),
  sort_order   INT NOT NULL DEFAULT 0,
  created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS fm_blog_posts_touch ON public.fm_blog_posts;
CREATE TRIGGER fm_blog_posts_touch BEFORE UPDATE ON public.fm_blog_posts
  FOR EACH ROW EXECUTE FUNCTION public.fm_touch_updated_at();

CREATE INDEX IF NOT EXISTS fm_blog_posts_status_idx ON public.fm_blog_posts (status);
CREATE INDEX IF NOT EXISTS fm_blog_posts_pub_idx   ON public.fm_blog_posts (published_at);

-- ── 6. SETTINGS ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_settings (
  id         TEXT PRIMARY KEY,
  settings   JSONB NOT NULL DEFAULT '{}'::JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Required row: the admin settings API and keepalive workflow read
-- id = 'finishmedia'.
INSERT INTO public.fm_settings (id, settings)
VALUES ('finishmedia', '{}'::JSONB)
ON CONFLICT (id) DO NOTHING;

-- ── 7. STATS (reserved for aggregate counters) ────────────────────
CREATE TABLE IF NOT EXISTS public.fm_stats (
  id         TEXT PRIMARY KEY,
  stats      JSONB NOT NULL DEFAULT '{}'::JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 8. CONTACT SUBMISSIONS ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_contact_submissions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  subject    TEXT,
  message    TEXT NOT NULL,
  status     TEXT NOT NULL DEFAULT 'new'
             CHECK (status IN ('new', 'read', 'responded', 'archived')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS fm_contact_created_idx
  ON public.fm_contact_submissions (created_at DESC);

-- ── 9. PARTNER SUBMISSIONS ───────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_partner_submissions (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT,
  brand_name  TEXT NOT NULL,
  talent_type TEXT,
  message     TEXT NOT NULL,
  status      TEXT NOT NULL DEFAULT 'new'
              CHECK (status IN ('new', 'read', 'responded', 'archived')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS fm_partner_created_idx
  ON public.fm_partner_submissions (created_at DESC);

-- ── 10. TALENT APPLICATIONS ─────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.fm_talent_applications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name          TEXT NOT NULL,
  email         TEXT NOT NULL,
  phone         TEXT,
  talent_type   TEXT NOT NULL,
  portfolio_url TEXT,
  message       TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'new'
                CHECK (status IN ('new', 'read', 'responded', 'archived')),
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS fm_talent_apps_created_idx
  ON public.fm_talent_applications (created_at DESC);

-- ── ROW LEVEL SECURITY ────────────────────────────────────────────
-- All application reads/writes go through the Next.js API routes with
-- the service-role key, which bypasses RLS. Enable RLS and allow no
-- anon/authenticated policies so no direct client access is possible.

ALTER TABLE public.fm_events ADD COLUMN IF NOT EXISTS body_html TEXT;

-- ── ROW LEVEL SECURITY ────────────────────────────────────────────
-- All application reads/writes go through the Next.js API routes with
-- the service-role key, which bypasses RLS. Enable RLS and allow no
-- anon/authenticated policies so no direct client access is possible.

ALTER TABLE public.fm_talents            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_events             ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_promotions         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_gallery            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_blog_posts         ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_settings           ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_stats              ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_contact_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_partner_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fm_talent_applications ENABLE ROW LEVEL SECURITY;
