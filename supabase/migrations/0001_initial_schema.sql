-- 0001_initial_schema.sql
-- Hikayatul Kifaah: Core PostgreSQL schema for Supabase
-- Uses UUID primary keys, timestamptz, strict constraints, indexes, and updated_at triggers.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Trigger function to automatically maintain updated_at timestamps
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

-- 1. Roles lookup table
CREATE TABLE public.roles (
  code text PRIMARY KEY CHECK (code IN ('super_admin', 'editor', 'contributor', 'member')),
  label text NOT NULL,
  description text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 2. User profiles (1:1 with auth.users; provisioned by Super Admin)
CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL UNIQUE,
  full_name text NOT NULL,
  role_code text NOT NULL DEFAULT 'member' REFERENCES public.roles(code),
  is_active boolean NOT NULL DEFAULT true,
  avatar_media_id uuid,
  last_login_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 3. Media assets metadata (binary files live in private Supabase Storage buckets)
CREATE TABLE public.media_assets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  bucket_name text NOT NULL CHECK (bucket_name IN (
    'member-avatars',
    'journal-media',
    'activity-media',
    'archive-media',
    'submission-temp',
    'identity-assets'
  )),
  storage_path text NOT NULL UNIQUE,
  file_name text NOT NULL,
  mime_type text NOT NULL,
  file_size_bytes bigint NOT NULL CHECK (file_size_bytes > 0 AND file_size_bytes <= 104857600),
  media_type text NOT NULL CHECK (media_type IN ('image', 'video', 'document')),
  width integer,
  height integer,
  duration_seconds integer,
  alt_text text DEFAULT '',
  caption text DEFAULT '',
  uploaded_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_media_assets_updated_at
  BEFORE UPDATE ON public.media_assets
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.profiles
  ADD CONSTRAINT fk_profiles_avatar_media
  FOREIGN KEY (avatar_media_id) REFERENCES public.media_assets(id) ON DELETE SET NULL;

-- 4. Divisions
CREATE TABLE public.divisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  arabic_name text DEFAULT '',
  description text NOT NULL DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_divisions_updated_at
  BEFORE UPDATE ON public.divisions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 5. Committee Members directory
CREATE TABLE public.members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid UNIQUE REFERENCES public.profiles(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  arabic_name text DEFAULT '',
  role_title text NOT NULL,
  bio text NOT NULL DEFAULT '',
  quote text DEFAULT '',
  portrait_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  is_featured boolean NOT NULL DEFAULT false,
  is_active boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_members_updated_at
  BEFORE UPDATE ON public.members
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 6. Member <-> Division assignments
CREATE TABLE public.member_divisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  member_id uuid NOT NULL REFERENCES public.members(id) ON DELETE CASCADE,
  division_id uuid NOT NULL REFERENCES public.divisions(id) ON DELETE CASCADE,
  is_coordinator boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (member_id, division_id)
);

-- 7. Identity Pages & Elements
CREATE TABLE public.identity_pages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  subtitle text DEFAULT '',
  arabic_title text DEFAULT '',
  body_markdown text NOT NULL DEFAULT '',
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order integer NOT NULL DEFAULT 0,
  published_at timestamptz,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_identity_pages_updated_at
  BEFORE UPDATE ON public.identity_pages
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.identity_elements (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  page_id uuid NOT NULL REFERENCES public.identity_pages(id) ON DELETE CASCADE,
  element_type text NOT NULL CHECK (element_type IN ('color', 'typography', 'principle', 'symbolism', 'document')),
  title text NOT NULL,
  subtitle text DEFAULT '',
  value_text text DEFAULT '',
  description text NOT NULL DEFAULT '',
  media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  sort_order integer NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_identity_elements_updated_at
  BEFORE UPDATE ON public.identity_elements
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 8. Formal Activities (Journey)
CREATE TABLE public.activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  summary text NOT NULL DEFAULT '',
  body_markdown text NOT NULL DEFAULT '',
  activity_date timestamptz NOT NULL,
  end_date timestamptz,
  location text NOT NULL DEFAULT '',
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'published', 'archived')),
  scheduled_for timestamptz,
  published_at timestamptz,
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_activities_updated_at
  BEFORE UPDATE ON public.activities
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.activity_divisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  activity_id uuid NOT NULL REFERENCES public.activities(id) ON DELETE CASCADE,
  division_id uuid NOT NULL REFERENCES public.divisions(id) ON DELETE CASCADE,
  UNIQUE (activity_id, division_id)
);

-- 9. Journal Entries
CREATE TABLE public.journal_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  excerpt text NOT NULL DEFAULT '',
  body_markdown text NOT NULL DEFAULT '',
  category text NOT NULL CHECK (category IN (
    'behind_the_scenes',
    'random_moments',
    'candid',
    'little_stories',
    'kifaah_notes',
    'photo_dumps',
    'hall_of_moments'
  )),
  tags text[] NOT NULL DEFAULT '{}',
  entry_date date NOT NULL DEFAULT CURRENT_DATE,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'published', 'archived')),
  scheduled_for timestamptz,
  published_at timestamptz,
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  author_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  is_featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_journal_entries_updated_at
  BEFORE UPDATE ON public.journal_entries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 10. Timeline Events
CREATE TABLE public.timeline_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  event_date date NOT NULL,
  phase_label text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  activity_id uuid REFERENCES public.activities(id) ON DELETE SET NULL,
  journal_entry_id uuid REFERENCES public.journal_entries(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_timeline_events_updated_at
  BEFORE UPDATE ON public.timeline_events
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 11. Archive Albums
CREATE TABLE public.albums (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL DEFAULT 'general',
  album_date date NOT NULL DEFAULT CURRENT_DATE,
  cover_media_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
  sort_order integer NOT NULL DEFAULT 0,
  created_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_albums_updated_at
  BEFORE UPDATE ON public.albums
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 12. Polymorphic Content <-> Media linkage (prevents orphaned media)
CREATE TABLE public.content_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN ('identity', 'activity', 'journal', 'album', 'legacy')),
  content_id uuid NOT NULL,
  media_id uuid NOT NULL REFERENCES public.media_assets(id) ON DELETE CASCADE,
  caption text DEFAULT '',
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (content_type, content_id, media_id)
);

-- 13. Contributor Submissions & Media
CREATE TABLE public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contributor_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  captured_date date NOT NULL DEFAULT CURRENT_DATE,
  category text NOT NULL DEFAULT 'candid',
  location text DEFAULT '',
  people_tags text[] NOT NULL DEFAULT '{}',
  status text NOT NULL DEFAULT 'pending_review' CHECK (status IN ('pending_review', 'approved', 'rejected', 'published')),
  reviewer_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewer_note text DEFAULT '',
  reviewed_at timestamptz,
  published_target_type text CHECK (published_target_type IN ('journal', 'album', 'activity')),
  published_target_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_submissions_updated_at
  BEFORE UPDATE ON public.submissions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE TABLE public.submission_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_id uuid NOT NULL REFERENCES public.submissions(id) ON DELETE CASCADE,
  media_id uuid NOT NULL REFERENCES public.media_assets(id) ON DELETE CASCADE,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (submission_id, media_id)
);

-- 14. Reactions (Like, Support, Inspiring - unique per user + content + type)
CREATE TABLE public.reactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content_type text NOT NULL CHECK (content_type IN ('activity', 'journal', 'album', 'media', 'legacy')),
  content_id uuid NOT NULL,
  reaction_type text NOT NULL CHECK (reaction_type IN ('like', 'support', 'inspiring')),
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, content_type, content_id, reaction_type)
);

-- 15. Moderated Guestbook
CREATE TABLE public.guestbook_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  message text NOT NULL CHECK (char_length(trim(message)) BETWEEN 3 AND 600),
  section text NOT NULL DEFAULT 'community' CHECK (section IN ('community', 'legacy')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  moderated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  moderation_note text DEFAULT '',
  moderated_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_guestbook_entries_updated_at
  BEFORE UPDATE ON public.guestbook_entries
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 16. System Settings (Singleton row for Archive Mode & Chronicle metadata)
CREATE TABLE public.site_settings (
  id integer PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  archive_mode boolean NOT NULL DEFAULT false,
  archive_mode_activated_at timestamptz,
  journey_start_date date NOT NULL DEFAULT '2026-08-01',
  journey_end_date date NOT NULL DEFAULT '2026-11-30',
  chronicle_title text NOT NULL DEFAULT 'Hikayatul Kifaah',
  chronicle_tagline text NOT NULL DEFAULT 'Every struggle has a story worth remembering.',
  legacy_group_photo_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  legacy_recap_video_id uuid REFERENCES public.media_assets(id) ON DELETE SET NULL,
  updated_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TRIGGER trg_site_settings_updated_at
  BEFORE UPDATE ON public.site_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- 17. Content Revision History
CREATE TABLE public.content_revisions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content_type text NOT NULL CHECK (content_type IN ('identity', 'activity', 'journal', 'album', 'timeline')),
  content_id uuid NOT NULL,
  revision_number integer NOT NULL,
  snapshot jsonb NOT NULL,
  changed_by uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  change_summary text NOT NULL DEFAULT '',
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (content_type, content_id, revision_number)
);

-- 18. Immutable Audit Logs
CREATE TABLE public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id uuid REFERENCES public.profiles(id) ON DELETE SET NULL,
  action text NOT NULL,
  target_table text NOT NULL,
  target_id text NOT NULL,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Performance & Pagination Indexes
CREATE INDEX idx_profiles_role_active ON public.profiles(role_code, is_active);
CREATE INDEX idx_members_active_order ON public.members(is_active, sort_order);
CREATE INDEX idx_activities_status_date ON public.activities(status, activity_date DESC);
CREATE INDEX idx_journal_status_date ON public.journal_entries(status, entry_date DESC);
CREATE INDEX idx_journal_category ON public.journal_entries(category, status);
CREATE INDEX idx_albums_status_date ON public.albums(status, album_date DESC);
CREATE INDEX idx_content_media_lookup ON public.content_media(content_type, content_id, sort_order);
CREATE INDEX idx_submissions_contributor_status ON public.submissions(contributor_id, status, created_at DESC);
CREATE INDEX idx_submissions_status_created ON public.submissions(status, created_at DESC);
CREATE INDEX idx_reactions_content ON public.reactions(content_type, content_id);
CREATE INDEX idx_guestbook_status_section ON public.guestbook_entries(status, section, created_at DESC);
CREATE INDEX idx_audit_logs_created ON public.audit_logs(created_at DESC);
