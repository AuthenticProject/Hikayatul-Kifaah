-- 0004_seed_data.sql
-- Demo seed data with CLEARLY LABELED fictional records.
-- Do NOT fabricate real KIIFAH members or official information.
-- All names/data are placeholder records for development only.

-- Seed roles
INSERT INTO public.roles (code, label, description) VALUES
  ('super_admin',  'Super Admin',  'Full system access, account provisioning, and system settings.'),
  ('editor',       'Editor',       'Manage and publish content, moderate submissions and guestbook.'),
  ('contributor',  'Contributor',  'Submit photographs, videos, and stories for review.'),
  ('member',       'Member',       'Read published content, react, and submit guestbook messages.')
ON CONFLICT (code) DO NOTHING;

-- Seed site settings singleton
INSERT INTO public.site_settings (id, archive_mode, journey_start_date, journey_end_date)
VALUES (1, false, '2026-08-01', '2026-11-30')
ON CONFLICT (id) DO NOTHING;

-- Seed divisions (fictional/demo)
INSERT INTO public.divisions (id, slug, name, arabic_name, description, sort_order) VALUES
  ('11111111-0001-0001-0001-000000000001', 'secretariat',    '[DEMO] Secretariat',       'الأمانة العامة',     'General coordination and documentation.', 1),
  ('11111111-0001-0001-0001-000000000002', 'media',          '[DEMO] Media & Creatives',  'الإعلام والإبداع',  'Photography, video, and design.', 2),
  ('11111111-0001-0001-0001-000000000003', 'programs',       '[DEMO] Programs',           'البرامج',           'Activity planning and execution.', 3),
  ('11111111-0001-0001-0001-000000000004', 'welfare',        '[DEMO] Welfare',            'الرعاية',           'Member welfare and hospitality.', 4),
  ('11111111-0001-0001-0001-000000000005', 'finance',        '[DEMO] Finance',            'المالية',           'Budget and resource management.', 5)
ON CONFLICT (id) DO NOTHING;

-- Seed identity pages (fictional demo)
INSERT INTO public.identity_pages (id, slug, title, subtitle, body_markdown, status, sort_order) VALUES
  ('22222222-0001-0001-0001-000000000001', 'history',    '[DEMO] History & Meaning',
   'The story behind the name',
   '## The Name KIIFAH — الكفاح

The word *KIIFAH* (الكفاح) is an Arabic noun meaning struggle, striving, and perseverance. It was chosen to represent...

> [!NOTE] This is a demo placeholder. The actual history text will be authored by the KIIFAH committee.

The committee was formed with the vision of building lasting bonds through shared purpose and meaningful activities spanning approximately four months.',
   'published', 1),
  ('22222222-0001-0001-0001-000000000002', 'logo',       '[DEMO] Logo Philosophy',
   'The mark of KIIFAH',
   '## The Logo

The KIIFAH logo incorporates the maple leaf motif as a symbol of **resilience**, **growth**, and **beauty through change**. The mark combines...

> [!NOTE] Logo assets from the official branding pack are referenced here.',
   'published', 2),
  ('22222222-0001-0001-0001-000000000003', 'manifesto',  '[DEMO] Manifesto',
   'Our principles and commitment',
   '## Manifesto

We strive. We document. We remember.

Every committee, every struggle, every moment of connection — these are the chapters of a story worth preserving for the future...',
   'published', 3)
ON CONFLICT (id) DO NOTHING;

-- Seed demo activities
INSERT INTO public.activities (id, slug, title, summary, activity_date, location, status, published_at) VALUES
  ('33333333-0001-0001-0001-000000000001', 'opening-ceremony-2026',
   '[DEMO] Opening Ceremony 2026',
   'The official commencement of the KIIFAH committee period with all members.',
   '2026-08-15 09:00:00+07', '[DEMO] University Hall A', 'published', now()),
  ('33333333-0001-0001-0001-000000000002', 'community-outreach-sept',
   '[DEMO] Community Outreach Programme',
   'Members visited local communities to distribute aid and conduct activities.',
   '2026-09-10 08:00:00+07', '[DEMO] Community Centre', 'published', now()),
  ('33333333-0001-0001-0001-000000000003', 'annual-dinner-2026',
   '[DEMO] Annual Dinner & Appreciation Night',
   'A formal dinner to celebrate milestones and appreciate all contributors.',
   '2026-11-20 18:30:00+07', '[DEMO] Grand Ballroom', 'published', now())
ON CONFLICT (id) DO NOTHING;

-- Seed activity-division links
INSERT INTO public.activity_divisions (activity_id, division_id) VALUES
  ('33333333-0001-0001-0001-000000000001', '11111111-0001-0001-0001-000000000001'),
  ('33333333-0001-0001-0001-000000000001', '11111111-0001-0001-0001-000000000003'),
  ('33333333-0001-0001-0001-000000000002', '11111111-0001-0001-0001-000000000004'),
  ('33333333-0001-0001-0001-000000000003', '11111111-0001-0001-0001-000000000001'),
  ('33333333-0001-0001-0001-000000000003', '11111111-0001-0001-0001-000000000002')
ON CONFLICT DO NOTHING;

-- Seed demo journal entries
INSERT INTO public.journal_entries (id, slug, title, excerpt, body_markdown, category, tags, entry_date, status, published_at) VALUES
  ('44444444-0001-0001-0001-000000000001',
   'first-week-setup',
   '[DEMO] The First Week — Setting Everything Up',
   'Chaos, laughter, and the smell of dry-erase markers. The first week was everything.',
   '## The First Week

There is something irreplaceable about the energy of a first week together. No one knows each other''s habits yet, everyone is on their best behavior...

> [!NOTE] This is a demo journal entry. Authors will contribute real entries through the submission and publishing workflow.',
   'behind_the_scenes', ARRAY['setup', 'week-one', 'memories'], '2026-08-20', 'published', now()),
  ('44444444-0001-0001-0001-000000000002',
   'candid-minutes',
   '[DEMO] Candid Minutes — When the Camera Catches You',
   'The unscripted moments that became the most memorable.',
   '## Candid Minutes

Nobody asked for these shots. Nobody posed. And yet these are the photographs we return to.',
   'candid', ARRAY['candid', 'photography', 'moments'], '2026-09-05', 'published', now()),
  ('44444444-0001-0001-0001-000000000003',
   'hall-of-moments-vol1',
   '[DEMO] Hall of Moments — Volume 1',
   'A curated collection of the best moments from the first month.',
   '## Hall of Moments, Vol. 1

These are the frames we chose to remember.',
   'hall_of_moments', ARRAY['hall-of-moments', 'curation', 'best-of'], '2026-09-30', 'published', now())
ON CONFLICT (id) DO NOTHING;

-- Seed demo timeline events
INSERT INTO public.timeline_events (title, event_date, phase_label, description, activity_id, status, sort_order) VALUES
  ('Committee Formation',           '2026-08-01', 'Phase 1 — Foundation',
   'The KIIFAH committee was officially formed and roles assigned.', NULL, 'published', 1),
  ('Opening Ceremony',              '2026-08-15', 'Phase 1 — Foundation',
   'Official commencement ceremony at University Hall.',
   '33333333-0001-0001-0001-000000000001', 'published', 2),
  ('First General Meeting',         '2026-08-22', 'Phase 1 — Foundation',
   'All divisions gathered for the first full committee meeting.', NULL, 'published', 3),
  ('Community Outreach',            '2026-09-10', 'Phase 2 — Active Service',
   'Members engaged with local communities.',
   '33333333-0001-0001-0001-000000000002', 'published', 4),
  ('Mid-Term Reflection',           '2026-10-01', 'Phase 3 — Deepening',
   'Internal reflection session on progress and learnings.', NULL, 'published', 5),
  ('Annual Dinner & Appreciation',  '2026-11-20', 'Phase 4 — Legacy',
   'Final celebration and appreciation night.',
   '33333333-0001-0001-0001-000000000003', 'published', 6),
  ('Chronicle Completion',          '2026-11-30', 'Phase 4 — Legacy',
   'Hikayatul Kifaah chronicle completed and preserved.', NULL, 'published', 7);
