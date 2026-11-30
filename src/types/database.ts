// src/types/database.ts
// Full TypeScript types mirroring the PostgreSQL schema.

export type RoleCode = 'super_admin' | 'admin' | 'editor' | 'contributor' | 'member'

export type ContentStatus = 'draft' | 'pending_review' | 'scheduled' | 'published' | 'archived'
export type JournalCategory =
  | 'behind_the_scenes'
  | 'random_moments'
  | 'candid'
  | 'little_stories'
  | 'kifaah_notes'
  | 'photo_dumps'
  | 'hall_of_moments'

export type MediaType = 'image' | 'video' | 'document'
export type ReactionType = 'like' | 'support' | 'inspiring'
export type ContentType = 'activity' | 'journal' | 'album' | 'media' | 'legacy'
export type GuestbookStatus = 'pending' | 'approved' | 'rejected'
export type SubmissionStatus = 'pending_review' | 'approved' | 'rejected' | 'published'
export type IdentityElementType = 'color' | 'typography' | 'principle' | 'symbolism' | 'document'
export type BucketName =
  | 'member-avatars'
  | 'journal-media'
  | 'activity-media'
  | 'archive-media'
  | 'submission-temp'
  | 'identity-assets'

// ---- Core Entities ----

export interface Role {
  code: RoleCode
  label: string
  description: string
  created_at: string
}

export interface Profile {
  id: string
  email: string
  full_name: string
  role_code: RoleCode
  is_active: boolean
  avatar_media_id: string | null
  last_login_at: string | null
  created_at: string
  updated_at: string
  // joined
  avatar_media?: MediaAsset | null
}

export interface MediaAsset {
  id: string
  bucket_name: BucketName
  storage_path: string
  file_name: string
  mime_type: string
  file_size_bytes: number
  media_type: MediaType
  width: number | null
  height: number | null
  duration_seconds: number | null
  alt_text: string
  caption: string
  uploaded_by: string | null
  is_published: boolean
  created_at: string
  updated_at: string
  // runtime: signed URL added by client
  signed_url?: string
}

export interface Division {
  id: string
  slug: string
  name: string
  arabic_name: string
  description: string
  sort_order: number
  created_at: string
  updated_at: string
  // joined
  member_count?: number
  coordinators?: Member[]
}

export interface Member {
  id: string
  profile_id: string | null
  full_name: string
  arabic_name: string
  role_title: string
  bio: string
  quote: string
  portrait_media_id: string | null
  is_featured: boolean
  is_active: boolean
  sort_order: number
  created_at: string
  updated_at: string
  // joined
  portrait_media?: MediaAsset | null
  divisions?: Division[]
}

export interface MemberDivision {
  id: string
  member_id: string
  division_id: string
  is_coordinator: boolean
  created_at: string
  division?: Division
  member?: Member
}

export interface IdentityPage {
  id: string
  slug: string
  title: string
  subtitle: string
  arabic_title: string
  body_markdown: string
  cover_media_id: string | null
  status: ContentStatus
  sort_order: number
  published_at: string | null
  author_id: string | null
  created_at: string
  updated_at: string
  cover_media?: MediaAsset | null
  elements?: IdentityElement[]
}

export interface IdentityElement {
  id: string
  page_id: string
  element_type: IdentityElementType
  title: string
  subtitle: string
  value_text: string
  description: string
  media_id: string | null
  sort_order: number
  status: ContentStatus
  created_at: string
  updated_at: string
  media?: MediaAsset | null
}

export interface Activity {
  id: string
  slug: string
  title: string
  summary: string
  body_markdown: string
  activity_date: string
  end_date: string | null
  location: string
  status: ContentStatus
  scheduled_for: string | null
  published_at: string | null
  cover_media_id: string | null
  author_id: string | null
  created_at: string
  updated_at: string
  // joined
  cover_media?: MediaAsset | null
  divisions?: Division[]
  media?: ContentMedia[]
  reaction_counts?: ReactionCounts
  my_reactions?: ReactionType[]
}

export interface JournalEntry {
  id: string
  slug: string
  title: string
  excerpt: string
  body_markdown: string
  category: JournalCategory
  tags: string[]
  entry_date: string
  status: ContentStatus
  scheduled_for: string | null
  published_at: string | null
  cover_media_id: string | null
  author_id: string | null
  is_featured: boolean
  created_at: string
  updated_at: string
  // joined
  cover_media?: MediaAsset | null
  author?: Profile | null
  media?: ContentMedia[]
  reaction_counts?: ReactionCounts
  my_reactions?: ReactionType[]
}

export interface TimelineEvent {
  id: string
  title: string
  event_date: string
  phase_label: string
  description: string
  activity_id: string | null
  journal_entry_id: string | null
  status: ContentStatus
  sort_order: number
  created_at: string
  updated_at: string
  activity?: Activity | null
  journal_entry?: JournalEntry | null
}

export interface Album {
  id: string
  slug: string
  title: string
  description: string
  category: string
  album_date: string
  cover_media_id: string | null
  status: ContentStatus
  sort_order: number
  created_by: string | null
  created_at: string
  updated_at: string
  cover_media?: MediaAsset | null
  media?: ContentMedia[]
  reaction_counts?: ReactionCounts
  my_reactions?: ReactionType[]
}

export interface ContentMedia {
  id: string
  content_type: string
  content_id: string
  media_id: string
  caption: string
  sort_order: number
  created_at: string
  media?: MediaAsset
}

export interface Submission {
  id: string
  contributor_id: string
  title: string
  description: string
  captured_date: string
  category: string
  location: string
  people_tags: string[]
  status: SubmissionStatus
  reviewer_id: string | null
  reviewer_note: string
  reviewed_at: string | null
  published_target_type: 'journal' | 'album' | 'activity' | null
  published_target_id: string | null
  created_at: string
  updated_at: string
  // joined
  contributor?: Profile
  reviewer?: Profile | null
  media?: SubmissionMedia[]
}

export interface SubmissionMedia {
  id: string
  submission_id: string
  media_id: string
  sort_order: number
  created_at: string
  media?: MediaAsset
}

export interface Reaction {
  id: string
  user_id: string
  content_type: ContentType
  content_id: string
  reaction_type: ReactionType
  created_at: string
}

export interface ReactionCounts {
  like: number
  support: number
  inspiring: number
}

export interface GuestbookEntry {
  id: string
  author_id: string
  message: string
  section: 'community' | 'legacy'
  status: GuestbookStatus
  moderated_by: string | null
  moderation_note: string
  moderated_at: string | null
  created_at: string
  updated_at: string
  author?: Profile
}

import type { SectionVisibility, CommitteeStage } from '../lib/chronicle'

export interface SiteSettings {
  id: 1
  archive_mode: boolean
  archive_mode_activated_at: string | null
  journey_start_date: string
  journey_end_date: string
  chronicle_title: string
  chronicle_tagline: string
  legacy_group_photo_id: string | null
  legacy_recap_video_id: string | null
  updated_by: string | null
  updated_at: string
  // Living Chronicle extensions (migration 0005)
  committee_stage?: CommitteeStage
  section_visibility?: SectionVisibility
  show_countdown?: boolean
  countdown_target_date?: string | null
  countdown_label?: string
  hero_message?: string
  hero_highlight?: string
  // Homepage Editor extensions (migration 0006)
  hero_image_media_id?: string | null
  featured_activity_ids?: string[]
  featured_journal_ids?: string[]
  featured_album_ids?: string[]
  section_order?: string[]
}

export interface AuditLog {
  id: string
  actor_id: string | null
  action: string
  target_table: string
  target_id: string
  metadata: Record<string, unknown>
  created_at: string
  actor?: Profile | null
}

export interface ContentRevision {
  id: string
  content_type: string
  content_id: string
  revision_number: number
  snapshot: Record<string, unknown>
  changed_by: string | null
  change_summary: string
  created_at: string
}

// ---- API Utility Types ----
export interface PaginatedResult<T> {
  data: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

export interface ApiError {
  code: string
  message: string
  details?: unknown
}
