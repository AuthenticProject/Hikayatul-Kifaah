-- 0005_living_chronicle.sql
-- Living Chronicle: section visibility, committee stage, and ongoing-state support.
-- Applied AFTER 0004_seed_data.sql.

-- Section availability states: 'available' | 'ongoing' | 'coming_later' | 'hidden'
-- Editors can toggle these in Admin → Settings without a deployment.

ALTER TABLE public.site_settings
  ADD COLUMN IF NOT EXISTS committee_stage text NOT NULL DEFAULT 'active'
    CHECK (committee_stage IN ('forming', 'active', 'final_stretch', 'post_event', 'archived')),
  ADD COLUMN IF NOT EXISTS section_visibility jsonb NOT NULL DEFAULT '{
    "identity":   "available",
    "people":     "available",
    "journey":    "ongoing",
    "journal":    "ongoing",
    "archive":    "ongoing",
    "community":  "available",
    "legacy":     "coming_later"
  }'::jsonb,
  ADD COLUMN IF NOT EXISTS show_countdown boolean NOT NULL DEFAULT false,
  ADD COLUMN IF NOT EXISTS countdown_target_date timestamptz,
  ADD COLUMN IF NOT EXISTS countdown_label text NOT NULL DEFAULT 'Main Event',
  ADD COLUMN IF NOT EXISTS hero_message text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS hero_highlight text NOT NULL DEFAULT '';

-- Update the seed settings row to reflect an ACTIVE committee
UPDATE public.site_settings
SET
  committee_stage = 'active',
  journey_start_date = '2026-10-01',
  journey_end_date = '2027-01-31',
  show_countdown = false,
  hero_message = 'The story is being written — right now.',
  hero_highlight = 'Week 9 of the committee'
WHERE id = 1;

-- Add a section_stage column to activities so each can be marked
ALTER TABLE public.activities
  ADD COLUMN IF NOT EXISTS availability text NOT NULL DEFAULT 'available'
    CHECK (availability IN ('available', 'ongoing', 'coming_later'));

-- Add same to journal_entries
ALTER TABLE public.journal_entries
  ADD COLUMN IF NOT EXISTS availability text NOT NULL DEFAULT 'available'
    CHECK (availability IN ('available', 'ongoing', 'coming_later'));

-- Add same to albums
ALTER TABLE public.albums
  ADD COLUMN IF NOT EXISTS availability text NOT NULL DEFAULT 'available'
    CHECK (availability IN ('available', 'ongoing', 'coming_later'));

-- Index for active-only content queries
CREATE INDEX IF NOT EXISTS idx_activities_availability
  ON public.activities(availability, status, activity_date DESC);

CREATE INDEX IF NOT EXISTS idx_journal_availability
  ON public.journal_entries(availability, status, entry_date DESC);
