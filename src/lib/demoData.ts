// src/lib/demoData.ts
// Demo/offline seed data — ACTIVE COMMITTEE (ongoing, not finished).
// All records are CLEARLY LABELED [DEMO]. No real KIIFAH member data.
// Dates reflect a committee that is currently active (started Oct 2026, ongoing).

import type {
  Profile, SiteSettings, Activity, JournalEntry,
  Member, Division, Album, TimelineEvent, MediaAsset
} from '../types/database'
import type { SectionVisibility, CommitteeStage } from './chronicle'

function demoMedia(id: string, path: string, alt_text: string, caption = ''): MediaAsset {
  return {
    id,
    bucket_name: 'journal-media',
    storage_path: path,
    file_name: path.split('/').pop() || 'photo.jpg',
    mime_type: 'image/jpeg',
    file_size_bytes: 0,
    media_type: 'image',
    width: null,
    height: null,
    duration_seconds: null,
    alt_text,
    caption,
    uploaded_by: null,
    is_published: true,
    created_at: '',
    updated_at: '',
    signed_url: path,
  }
}

// ─── Auth / Settings ────────────────────────────────────────────────────────

export const DEMO_PROFILE: Profile = {
  id: 'demo-user-00000000-0000-0000-0000-000000000001',
  email: 'demo@kifaah.local',
  full_name: '[DEMO] Super Admin',
  role_code: 'super_admin',
  is_active: true,
  avatar_media_id: null,
  last_login_at: new Date().toISOString(),
  created_at: '2026-10-01T00:00:00Z',
  updated_at: new Date().toISOString(),
}

export const DEMO_SETTINGS: SiteSettings = {
  id: 1,
  archive_mode: false,
  archive_mode_activated_at: null,
  journey_start_date: '2026-10-01',
  journey_end_date: '2027-01-31',
  chronicle_title: 'Hikayatul Kifaah',
  chronicle_tagline: 'Every struggle has a story worth remembering.',
  legacy_group_photo_id: null,
  legacy_recap_video_id: null,
  updated_by: null,
  updated_at: new Date().toISOString(),
  // Living Chronicle extensions
  committee_stage: 'active' as CommitteeStage,
  section_visibility: {
    identity:  'available',
    people:    'available',
    journey:   'ongoing',
    journal:   'ongoing',
    archive:   'ongoing',
    community: 'available',
    legacy:    'coming_later',
  } as SectionVisibility,
  show_countdown: false,
  countdown_target_date: null,
  countdown_label: 'Main Event',
  hero_message: 'The story is still being written.',
  hero_highlight: 'Committee active',
}

// ─── Divisions ───────────────────────────────────────────────────────────────

export const DEMO_DIVISIONS: Division[] = [
  { id: 'div-01', slug: 'secretariat', name: '[DEMO] Secretariat', arabic_name: 'الأمانة العامة', description: 'General coordination and documentation.', sort_order: 1, created_at: '', updated_at: '' },
  { id: 'div-02', slug: 'media', name: '[DEMO] Media & Creatives', arabic_name: 'الإعلام والإبداع', description: 'Photography, video, and design.', sort_order: 2, created_at: '', updated_at: '' },
  { id: 'div-03', slug: 'programs', name: '[DEMO] Programs', arabic_name: 'البرامج', description: 'Activity planning and execution.', sort_order: 3, created_at: '', updated_at: '' },
  { id: 'div-04', slug: 'welfare', name: '[DEMO] Welfare', arabic_name: 'الرعاية', description: 'Member welfare and hospitality.', sort_order: 4, created_at: '', updated_at: '' },
  { id: 'div-05', slug: 'finance', name: '[DEMO] Finance', arabic_name: 'المالية', description: 'Budget and resource management.', sort_order: 5, created_at: '', updated_at: '' },
]

// ─── Members ─────────────────────────────────────────────────────────────────

export const DEMO_MEMBERS: Member[] = [
  {
    id: 'mbr-01', profile_id: null, full_name: '[DEMO] Ahmad Placeholder',
    arabic_name: 'أحمد', role_title: 'Chairperson',
    bio: 'Demo placeholder member. Real member information will be added by the editor.',
    quote: 'Every struggle leaves a mark.',
    portrait_media_id: 'med-mbr-01',
    portrait_media: demoMedia('med-mbr-01', '/images/05-editorial-portrait.jpg', 'Editorial portrait of committee chairperson'),
    is_featured: true, is_active: true, sort_order: 1,
    created_at: '', updated_at: '', divisions: [DEMO_DIVISIONS[0]],
  },
  {
    id: 'mbr-02', profile_id: null, full_name: '[DEMO] Siti Placeholder',
    arabic_name: 'سيتي', role_title: 'Vice Chairperson',
    bio: 'Demo placeholder member.',
    quote: 'Strength in unity.',
    portrait_media_id: null, is_featured: true, is_active: true, sort_order: 2,
    created_at: '', updated_at: '', divisions: [DEMO_DIVISIONS[0]],
  },
  {
    id: 'mbr-03', profile_id: null, full_name: '[DEMO] Ali Placeholder',
    arabic_name: 'علي', role_title: 'Media Coordinator',
    bio: 'Demo placeholder member.',
    quote: 'Stories outlive events.',
    portrait_media_id: null, is_featured: false, is_active: true, sort_order: 3,
    created_at: '', updated_at: '', divisions: [DEMO_DIVISIONS[1]],
  },
  {
    id: 'mbr-04', profile_id: null, full_name: '[DEMO] Nurul Placeholder',
    arabic_name: 'نورل', role_title: 'Programs Lead',
    bio: 'Demo placeholder member.',
    quote: 'Make every moment count.',
    portrait_media_id: null, is_featured: false, is_active: true, sort_order: 4,
    created_at: '', updated_at: '', divisions: [DEMO_DIVISIONS[2]],
  },
]

// ─── Activities (mix: one past, one ongoing, one upcoming) ───────────────────
// Dates relative to an active committee starting Oct 2026.

export const DEMO_ACTIVITIES: Activity[] = [
  {
    id: 'act-01',
    slug: 'orientation-gathering',
    title: '[DEMO] Orientation & Committee Gathering',
    summary: 'The committee met officially for the first time — introductions, roles, and the beginning of everything.',
    body_markdown: `## Orientation & Gathering

The first formal gathering of the KIIFAH committee. Roles were announced, divisions were introduced, and the four-month journey officially began.

> [!NOTE] This is a demo record. Real activity documentation will be added by the editor.`,
    activity_date: '2026-10-05T09:00:00+07:00',
    end_date: null,
    location: '[DEMO] University Hall A',
    status: 'published',
    scheduled_for: null,
    published_at: '2026-10-06T00:00:00Z',
    cover_media_id: 'med-act-01',
    cover_media: demoMedia('med-act-01', '/images/01-committee-gathering.jpg', 'Committee orientation gathering in campus auditorium'),
    author_id: null, created_at: '', updated_at: '',
    reaction_counts: { like: 8, support: 5, inspiring: 3 },
    my_reactions: [],
  },
  {
    id: 'act-02',
    slug: 'community-programme',
    title: '[DEMO] Community Programme',
    summary: 'An outreach activity in progress — documentation being collected by the media team.',
    body_markdown: `## Community Programme

The community programme is currently underway. Media documentation is being collected and will be published once reviewed.

> [!NOTE] This is a demo record showing an ongoing activity.`,
    activity_date: '2026-11-15T08:00:00+07:00',
    end_date: null,
    location: '[DEMO] Community Centre',
    status: 'published',
    scheduled_for: null,
    published_at: '2026-11-15T12:00:00Z',
    cover_media_id: 'med-act-02',
    cover_media: demoMedia('med-act-02', '/images/03-documentary-meeting.jpg', 'Community programme coordination meeting'),
    author_id: null, created_at: '', updated_at: '',
    reaction_counts: { like: 4, support: 6, inspiring: 2 },
    my_reactions: ['like'],
  },
  {
    id: 'act-03',
    slug: 'annual-dinner',
    title: '[DEMO] Annual Dinner & Appreciation Night',
    summary: 'Coming soon — the committee\'s formal appreciation dinner to celebrate milestones and contributions.',
    body_markdown: `## Annual Dinner

Details and documentation for this upcoming event will be published after it takes place.

> [!NOTE] This is a demo record for a future activity.`,
    activity_date: '2027-01-20T18:30:00+07:00',
    end_date: null,
    location: '[DEMO] TBC',
    status: 'draft', // not yet published
    scheduled_for: null,
    published_at: null,
    cover_media_id: 'med-act-03',
    cover_media: demoMedia('med-act-03', '/images/09-stage-preparation.jpg', 'Dramatic stage lighting preparation ahead of appreciation night'),
    author_id: null, created_at: '', updated_at: '',
    reaction_counts: { like: 0, support: 0, inspiring: 0 },
    my_reactions: [],
  },
]

// Published activities only (what members can see now)
export const DEMO_PUBLISHED_ACTIVITIES = DEMO_ACTIVITIES.filter(a => a.status === 'published')

// ─── Journal Entries (some published, one being written) ─────────────────────

export const DEMO_JOURNAL_ENTRIES: JournalEntry[] = [
  {
    id: 'jnl-01',
    slug: 'first-week-orientasi',
    title: '[DEMO] First Week — Orientasi dan Permulaan',
    excerpt: 'The energy of a first week is unlike anything else. Chaos, anticipation, and the quiet excitement of something beginning.',
    body_markdown: `## First Week

There is something irreplaceable about the energy of a first week together. No roles have hardened yet. No habits have formed. Everyone is still figuring out how to be a committee.

The chairs scraped across the floor as divisions arranged themselves. Names were repeated, roles explained, and somewhere in the middle of it all — a shared purpose started to take shape.

> [!NOTE] This is a demo journal entry. Authors will contribute real entries through the submission and publishing workflow.`,
    category: 'behind_the_scenes',
    tags: ['orientation', 'week-one', 'beginnings'],
    entry_date: '2026-10-08',
    status: 'published',
    scheduled_for: null,
    published_at: '2026-10-09T00:00:00Z',
    cover_media_id: 'med-jnl-01',
    cover_media: demoMedia('med-jnl-01', '/images/04-bts-preparation.jpg', 'Behind-the-scenes hall preparation during orientation week'),
    author_id: null, is_featured: true,
    created_at: '', updated_at: '',
    reaction_counts: { like: 12, support: 7, inspiring: 9 },
    my_reactions: [],
  },
  {
    id: 'jnl-02',
    slug: 'candid-october',
    title: '[DEMO] Candid October — Unposed, Unpretty, and Ours',
    excerpt: 'Nobody posed for these. That\'s what makes them worth keeping.',
    body_markdown: `## Candid October

The best photographs are the ones nobody planned.

Someone laughing at the wrong moment. A group huddled over a phone. The quiet second between one task ending and another beginning.

These are the frames we keep.

> [!NOTE] This is a demo entry. Real candid journals will be published as the committee progresses.`,
    category: 'candid',
    tags: ['candid', 'october', 'moments'],
    entry_date: '2026-10-25',
    status: 'published',
    scheduled_for: null,
    published_at: '2026-10-26T00:00:00Z',
    cover_media_id: 'med-jnl-02',
    cover_media: demoMedia('med-jnl-02', '/images/06-candid-laughter.jpg', 'Candid laughter among committee members during a break'),
    author_id: null, is_featured: false,
    created_at: '', updated_at: '',
    reaction_counts: { like: 18, support: 9, inspiring: 14 },
    my_reactions: ['inspiring'],
  },
  // This one is a draft — editor is currently writing it
  {
    id: 'jnl-03',
    slug: 'november-notes',
    title: '[DEMO] November Notes — Still Being Written',
    excerpt: 'This entry is in progress.',
    body_markdown: `## November Notes

*This journal entry is currently being drafted by the editorial team.*`,
    category: 'kifaah_notes',
    tags: ['november', 'notes'],
    entry_date: '2026-11-30',
    status: 'draft', // not published yet
    scheduled_for: null,
    published_at: null,
    cover_media_id: 'med-jnl-02',
    cover_media: demoMedia('med-jnl-02', '/images/06-candid-laughter.jpg', 'Candid laughter among committee members during a break'),
    author_id: null, is_featured: false,
    created_at: '', updated_at: '',
    reaction_counts: { like: 0, support: 0, inspiring: 0 },
    my_reactions: [],
  },
]

export const DEMO_PUBLISHED_JOURNAL = DEMO_JOURNAL_ENTRIES.filter(e => e.status === 'published')

// ─── Albums (ongoing, actively being collected) ───────────────────────────────

export const DEMO_ALBUMS: Album[] = [
  {
    id: 'alb-01',
    slug: 'orientation-album',
    title: '[DEMO] Orientation Day — Photo Collection',
    description: 'Photographs from the opening gathering. Documentation submitted by the media team.',
    category: 'formal',
    album_date: '2026-10-05',
    cover_media_id: 'med-alb-01',
    cover_media: demoMedia('med-alb-01', '/images/01-committee-gathering.jpg', 'Orientation day committee gathering'),
    status: 'published',
    sort_order: 1,
    created_by: null, created_at: '', updated_at: '',
    reaction_counts: { like: 6, support: 4, inspiring: 3 },
    my_reactions: [],
  },
  {
    id: 'alb-02',
    slug: 'candid-october-album',
    title: '[DEMO] October Candids — Ongoing Collection',
    description: 'Candid photographs from October. More being added as submissions are reviewed.',
    category: 'candid',
    album_date: '2026-10-31',
    cover_media_id: 'med-alb-02',
    cover_media: demoMedia('med-alb-02', '/images/06-candid-laughter.jpg', 'October candid committee moments'),
    status: 'published',
    sort_order: 2,
    created_by: null, created_at: '', updated_at: '',
    reaction_counts: { like: 11, support: 7, inspiring: 8 },
    my_reactions: ['like'],
  },
]

// ─── Timeline (mix of past events + upcoming markers) ────────────────────────

export const DEMO_TIMELINE: TimelineEvent[] = [
  {
    id: 'tl-01',
    title: 'Committee Formation',
    event_date: '2026-10-01',
    phase_label: 'Phase 1 — Foundation',
    description: 'The KIIFAH committee was officially formed. Roles assigned, divisions constituted.',
    activity_id: null, journal_entry_id: null,
    status: 'published', sort_order: 1, created_at: '', updated_at: '',
  },
  {
    id: 'tl-02',
    title: 'Orientation Gathering',
    event_date: '2026-10-05',
    phase_label: 'Phase 1 — Foundation',
    description: 'First official full committee gathering. The journey begins.',
    activity_id: 'act-01', journal_entry_id: null,
    status: 'published', sort_order: 2, created_at: '', updated_at: '',
    activity: DEMO_ACTIVITIES[0],
  },
  {
    id: 'tl-03',
    title: 'Chronicle Goes Live',
    event_date: '2026-10-10',
    phase_label: 'Phase 1 — Foundation',
    description: 'Hikayatul Kifaah launched as the committee\'s private digital chronicle.',
    activity_id: null, journal_entry_id: null,
    status: 'published', sort_order: 3, created_at: '', updated_at: '',
  },
  {
    id: 'tl-04',
    title: 'Community Programme',
    event_date: '2026-11-15',
    phase_label: 'Phase 2 — Active Service',
    description: 'Outreach activity — currently underway.',
    activity_id: 'act-02', journal_entry_id: null,
    status: 'published', sort_order: 4, created_at: '', updated_at: '',
    activity: DEMO_ACTIVITIES[1],
  },
  // Future markers — help editors plan the narrative arc
  {
    id: 'tl-05',
    title: 'Annual Dinner & Appreciation Night',
    event_date: '2027-01-20',
    phase_label: 'Phase 3 — Legacy',
    description: 'The final major event of the committee period.',
    activity_id: null, journal_entry_id: null,
    status: 'draft', // coming later
    sort_order: 5, created_at: '', updated_at: '',
  },
  {
    id: 'tl-06',
    title: 'Chronicle Archive',
    event_date: '2027-01-31',
    phase_label: 'Phase 3 — Legacy',
    description: 'Committee period ends. Chronicle preserved as archive.',
    activity_id: null, journal_entry_id: null,
    status: 'draft', // coming later
    sort_order: 6, created_at: '', updated_at: '',
  },
]

export const DEMO_PUBLISHED_TIMELINE = DEMO_TIMELINE.filter(e => e.status === 'published')
