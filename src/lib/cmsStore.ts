import { useCallback, useEffect, useState } from 'react'
import { IS_SUPABASE_CONFIGURED, getSignedUrl, storagePath, supabase, uploadFile } from './supabase'
import { useAuth } from '../contexts/AuthContext'
import {
  DEMO_ACTIVITIES,
  DEMO_ALBUMS,
  DEMO_DIVISIONS,
  DEMO_JOURNAL_ENTRIES,
  DEMO_MEMBERS,
  DEMO_TIMELINE,
} from './demoData'
import type {
  Activity,
  Album,
  AuditLog,
  ContentStatus,
  Division,
  JournalEntry,
  MediaAsset,
  Member,
  Profile,
  TimelineEvent,
} from '../types/database'

const CMS_STORAGE_KEY = 'kifaah_cms_demo_state_v1'
const MAX_UPLOAD_BYTES = 10 * 1024 * 1024 // 10 MB
const ALLOWED_MIME_PREFIXES = ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'video/mp4', 'video/webm']

interface CmsDemoState {
  journals: JournalEntry[]
  activities: Activity[]
  timeline: TimelineEvent[]
  albums: Album[]
  members: Member[]
  divisions: Division[]
  mediaAssets: MediaAsset[]
  auditLogs: AuditLog[]
}

function seedMediaAssets(): MediaAsset[] {
  const seen = new Map<string, MediaAsset>()
  for (const a of DEMO_ACTIVITIES) if (a.cover_media) seen.set(a.cover_media.id, a.cover_media)
  for (const j of DEMO_JOURNAL_ENTRIES) if (j.cover_media) seen.set(j.cover_media.id, j.cover_media)
  for (const alb of DEMO_ALBUMS) if (alb.cover_media) seen.set(alb.cover_media.id, alb.cover_media)
  for (const m of DEMO_MEMBERS) if (m.portrait_media) seen.set(m.portrait_media.id, m.portrait_media)
  return Array.from(seen.values())
}

function defaultDemoState(): CmsDemoState {
  return {
    journals: DEMO_JOURNAL_ENTRIES,
    activities: DEMO_ACTIVITIES,
    timeline: DEMO_TIMELINE,
    albums: DEMO_ALBUMS,
    members: DEMO_MEMBERS,
    divisions: DEMO_DIVISIONS,
    mediaAssets: seedMediaAssets(),
    auditLogs: [
      {
        id: 'aud-seed-01',
        actor_id: null,
        action: 'system.init',
        target_table: 'site_settings',
        target_id: '1',
        metadata: { summary: 'Living Chronicle CMS initialized in active mandate mode' },
        created_at: new Date().toISOString(),
        actor: null,
      },
    ],
  }
}

function loadDemoState(): CmsDemoState {
  if (typeof window === 'undefined') return defaultDemoState()
  try {
    const raw = sessionStorage.getItem(CMS_STORAGE_KEY)
    if (!raw) return defaultDemoState()
    return JSON.parse(raw) as CmsDemoState
  } catch {
    return defaultDemoState()
  }
}

function saveDemoState(state: CmsDemoState): void {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.setItem(CMS_STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Ignore storage quota errors
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
}

export function isMediaReferenced(
  mediaId: string,
  state: Pick<CmsDemoState, 'journals' | 'activities' | 'albums' | 'members'>,
  heroImageMediaId?: string | null,
): string | null {
  if (heroImageMediaId && heroImageMediaId === mediaId) return 'Homepage Hero'
  const act = state.activities.find(a => a.cover_media_id === mediaId)
  if (act) return `Activity: ${act.title}`
  const jnl = state.journals.find(j => j.cover_media_id === mediaId)
  if (jnl) return `Journal: ${jnl.title}`
  const alb = state.albums.find(a => a.cover_media_id === mediaId)
  if (alb) return `Album: ${alb.title}`
  const mbr = state.members.find(m => m.portrait_media_id === mediaId)
  if (mbr) return `Member: ${mbr.full_name}`
  return null
}

export async function recordAuditEvent(
  actor: Profile | null,
  isDemoMode: boolean,
  action: string,
  targetTable: string,
  targetId: string,
  metadata: Record<string, unknown> = {},
): Promise<AuditLog> {
  const entry: AuditLog = {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    actor_id: actor?.id ?? null,
    action,
    target_table: targetTable,
    target_id: targetId,
    metadata,
    created_at: new Date().toISOString(),
    actor: actor ?? null,
  }

  if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
    const cur = loadDemoState()
    cur.auditLogs = [entry, ...cur.auditLogs].slice(0, 200)
    saveDemoState(cur)
    return entry
  }

  await supabase.from('audit_logs').insert({
    actor_id: actor?.id ?? null,
    action,
    target_table: targetTable,
    target_id: targetId,
    metadata,
  })
  return entry
}

export function useCmsData() {
  const { isDemoMode, profile, settings } = useAuth()
  const [state, setState] = useState<CmsDemoState>(() => loadDemoState())
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const refresh = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      setState(loadDemoState())
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    Promise.all([
      supabase.from('journal_entries').select('*, cover_media:media_assets(*)').order('entry_date', { ascending: false }),
      supabase.from('activities').select('*, cover_media:media_assets(*)').order('activity_date', { ascending: false }),
      supabase.from('timeline_events').select('*').order('sort_order', { ascending: true }),
      supabase.from('albums').select('*, cover_media:media_assets(*)').order('sort_order', { ascending: true }),
      supabase.from('members').select('*, portrait_media:media_assets(*)').order('sort_order', { ascending: true }),
      supabase.from('divisions').select('*').order('sort_order', { ascending: true }),
      supabase.from('media_assets').select('*').order('created_at', { ascending: false }),
      supabase.from('audit_logs').select('*, actor:profiles(*)').order('created_at', { ascending: false }).limit(100),
    ]).then(([jRes, aRes, tRes, albRes, mRes, dRes, medRes, audRes]) => {
      if (cancelled) return
      const firstErr = jRes.error || aRes.error || tRes.error || albRes.error || mRes.error || dRes.error || medRes.error || audRes.error
      if (firstErr) {
        setError(firstErr.message)
      } else {
        setState({
          journals: (jRes.data as JournalEntry[]) ?? [],
          activities: (aRes.data as Activity[]) ?? [],
          timeline: (tRes.data as TimelineEvent[]) ?? [],
          albums: (albRes.data as Album[]) ?? [],
          members: (mRes.data as Member[]) ?? [],
          divisions: (dRes.data as Division[]) ?? [],
          mediaAssets: (medRes.data as MediaAsset[]) ?? [],
          auditLogs: (audRes.data as AuditLog[]) ?? [],
        })
      }
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode, tick])

  const commitDemo = (updater: (prev: CmsDemoState) => CmsDemoState) => {
    setState(prev => {
      const next = updater(prev)
      saveDemoState(next)
      return next
    })
  }

  // ─── JOURNAL CRUD ──────────────────────────────────────────────────────────
  const saveJournal = async (draft: Partial<JournalEntry> & { id?: string }): Promise<{ error: string | null }> => {
    if (!draft.title?.trim()) return { error: 'Title is required.' }
    const isNew = !draft.id
    const id = draft.id ?? `jnl-${Date.now()}`
    const now = new Date().toISOString()
    const status: ContentStatus = draft.status ?? 'draft'
    const cover = draft.cover_media_id
      ? state.mediaAssets.find(m => m.id === draft.cover_media_id) ?? null
      : null

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const entry: JournalEntry = {
        id,
        slug: draft.slug?.trim() || slugify(draft.title),
        title: draft.title.trim(),
        excerpt: draft.excerpt?.trim() ?? '',
        body_markdown: draft.body_markdown ?? '',
        category: draft.category ?? 'kifaah_notes',
        tags: draft.tags ?? [],
        entry_date: draft.entry_date || now.slice(0, 10),
        status,
        scheduled_for: draft.scheduled_for ?? null,
        published_at: status === 'published' ? (draft.published_at ?? now) : null,
        cover_media_id: draft.cover_media_id ?? null,
        cover_media: cover,
        author_id: profile?.id ?? null,
        is_featured: Boolean(draft.is_featured),
        created_at: draft.created_at ?? now,
        updated_at: now,
        reaction_counts: draft.reaction_counts ?? { like: 0, support: 0, inspiring: 0 },
        my_reactions: draft.my_reactions ?? [],
      }
      commitDemo(prev => ({
        ...prev,
        journals: isNew ? [entry, ...prev.journals] : prev.journals.map(j => (j.id === id ? entry : j)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'journal.create' : `journal.${status}`, 'journal_entries', id, { title: entry.title })
      refresh()
      return { error: null }
    }

    const payload = {
      slug: draft.slug?.trim() || slugify(draft.title),
      title: draft.title.trim(),
      excerpt: draft.excerpt?.trim() ?? '',
      body_markdown: draft.body_markdown ?? '',
      category: draft.category ?? 'kifaah_notes',
      tags: draft.tags ?? [],
      entry_date: draft.entry_date || now.slice(0, 10),
      status,
      published_at: status === 'published' ? (draft.published_at ?? now) : null,
      cover_media_id: draft.cover_media_id ?? null,
      is_featured: Boolean(draft.is_featured),
    }
    const { error: err } = isNew
      ? await supabase.from('journal_entries').insert({ ...payload, author_id: profile?.id ?? null })
      : await supabase.from('journal_entries').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'journal.create' : `journal.${status}`, 'journal_entries', id, { title: payload.title })
    refresh()
    return { error: null }
  }

  const deleteJournal = async (id: string, title: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, journals: prev.journals.filter(j => j.id !== id) }))
      await recordAuditEvent(profile, true, 'journal.delete', 'journal_entries', id, { title })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('journal_entries').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'journal.delete', 'journal_entries', id, { title })
    refresh()
    return { error: null }
  }

  // ─── ACTIVITIES CRUD ───────────────────────────────────────────────────────
  const saveActivity = async (draft: Partial<Activity> & { id?: string }): Promise<{ error: string | null }> => {
    if (!draft.title?.trim()) return { error: 'Title is required.' }
    const isNew = !draft.id
    const id = draft.id ?? `act-${Date.now()}`
    const now = new Date().toISOString()
    const status: ContentStatus = draft.status ?? 'draft'
    const cover = draft.cover_media_id
      ? state.mediaAssets.find(m => m.id === draft.cover_media_id) ?? null
      : null

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const act: Activity = {
        id,
        slug: draft.slug?.trim() || slugify(draft.title),
        title: draft.title.trim(),
        summary: draft.summary?.trim() ?? '',
        body_markdown: draft.body_markdown ?? '',
        activity_date: draft.activity_date || now,
        end_date: draft.end_date ?? null,
        location: draft.location?.trim() ?? '',
        status,
        scheduled_for: draft.scheduled_for ?? null,
        published_at: status === 'published' ? (draft.published_at ?? now) : null,
        cover_media_id: draft.cover_media_id ?? null,
        cover_media: cover,
        author_id: profile?.id ?? null,
        created_at: draft.created_at ?? now,
        updated_at: now,
        reaction_counts: draft.reaction_counts ?? { like: 0, support: 0, inspiring: 0 },
        my_reactions: draft.my_reactions ?? [],
      }
      commitDemo(prev => ({
        ...prev,
        activities: isNew ? [act, ...prev.activities] : prev.activities.map(a => (a.id === id ? act : a)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'activity.create' : `activity.${status}`, 'activities', id, { title: act.title })
      refresh()
      return { error: null }
    }

    const payload = {
      slug: draft.slug?.trim() || slugify(draft.title),
      title: draft.title.trim(),
      summary: draft.summary?.trim() ?? '',
      body_markdown: draft.body_markdown ?? '',
      activity_date: draft.activity_date || now,
      location: draft.location?.trim() ?? '',
      status,
      published_at: status === 'published' ? (draft.published_at ?? now) : null,
      cover_media_id: draft.cover_media_id ?? null,
    }
    const { error: err } = isNew
      ? await supabase.from('activities').insert({ ...payload, author_id: profile?.id ?? null })
      : await supabase.from('activities').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'activity.create' : `activity.${status}`, 'activities', id, { title: payload.title })
    refresh()
    return { error: null }
  }

  const deleteActivity = async (id: string, title: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, activities: prev.activities.filter(a => a.id !== id) }))
      await recordAuditEvent(profile, true, 'activity.delete', 'activities', id, { title })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('activities').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'activity.delete', 'activities', id, { title })
    refresh()
    return { error: null }
  }

  // ─── TIMELINE CRUD ─────────────────────────────────────────────────────────
  const saveTimelineEvent = async (draft: Partial<TimelineEvent> & { id?: string }): Promise<{ error: string | null }> => {
    if (!draft.title?.trim()) return { error: 'Milestone title is required.' }
    const isNew = !draft.id
    const id = draft.id ?? `tl-${Date.now()}`
    const now = new Date().toISOString()
    const status: ContentStatus = draft.status ?? 'draft'

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const ev: TimelineEvent = {
        id,
        title: draft.title.trim(),
        event_date: draft.event_date || now.slice(0, 10),
        phase_label: draft.phase_label?.trim() || 'Phase 2 — Active Service',
        description: draft.description?.trim() ?? '',
        activity_id: draft.activity_id ?? null,
        journal_entry_id: draft.journal_entry_id ?? null,
        status,
        sort_order: draft.sort_order ?? state.timeline.length + 1,
        created_at: draft.created_at ?? now,
        updated_at: now,
      }
      commitDemo(prev => ({
        ...prev,
        timeline: isNew ? [...prev.timeline, ev] : prev.timeline.map(t => (t.id === id ? ev : t)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'timeline.create' : `timeline.${status}`, 'timeline_events', id, { title: ev.title })
      refresh()
      return { error: null }
    }

    const payload = {
      title: draft.title.trim(),
      event_date: draft.event_date || now.slice(0, 10),
      phase_label: draft.phase_label?.trim() || 'Phase 2 — Active Service',
      description: draft.description?.trim() ?? '',
      status,
      sort_order: draft.sort_order ?? state.timeline.length + 1,
    }
    const { error: err } = isNew
      ? await supabase.from('timeline_events').insert(payload)
      : await supabase.from('timeline_events').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'timeline.create' : `timeline.${status}`, 'timeline_events', id, { title: payload.title })
    refresh()
    return { error: null }
  }

  const deleteTimelineEvent = async (id: string, title: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, timeline: prev.timeline.filter(t => t.id !== id) }))
      await recordAuditEvent(profile, true, 'timeline.delete', 'timeline_events', id, { title })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('timeline_events').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'timeline.delete', 'timeline_events', id, { title })
    refresh()
    return { error: null }
  }

  // ─── ALBUMS CRUD ───────────────────────────────────────────────────────────
  const saveAlbum = async (draft: Partial<Album> & { id?: string }): Promise<{ error: string | null }> => {
    if (!draft.title?.trim()) return { error: 'Album title is required.' }
    const isNew = !draft.id
    const id = draft.id ?? `alb-${Date.now()}`
    const now = new Date().toISOString()
    const status: ContentStatus = draft.status ?? 'draft'
    const cover = draft.cover_media_id
      ? state.mediaAssets.find(m => m.id === draft.cover_media_id) ?? null
      : null

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const alb: Album = {
        id,
        slug: draft.slug?.trim() || slugify(draft.title),
        title: draft.title.trim(),
        description: draft.description?.trim() ?? '',
        category: draft.category ?? 'formal',
        album_date: draft.album_date || now.slice(0, 10),
        cover_media_id: draft.cover_media_id ?? null,
        cover_media: cover,
        status,
        sort_order: draft.sort_order ?? state.albums.length + 1,
        created_by: profile?.id ?? null,
        created_at: draft.created_at ?? now,
        updated_at: now,
        reaction_counts: draft.reaction_counts ?? { like: 0, support: 0, inspiring: 0 },
        my_reactions: draft.my_reactions ?? [],
      }
      commitDemo(prev => ({
        ...prev,
        albums: isNew ? [...prev.albums, alb] : prev.albums.map(a => (a.id === id ? alb : a)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'album.create' : `album.${status}`, 'albums', id, { title: alb.title })
      refresh()
      return { error: null }
    }

    const payload = {
      slug: draft.slug?.trim() || slugify(draft.title),
      title: draft.title.trim(),
      description: draft.description?.trim() ?? '',
      category: draft.category ?? 'formal',
      album_date: draft.album_date || now.slice(0, 10),
      cover_media_id: draft.cover_media_id ?? null,
      status,
      sort_order: draft.sort_order ?? state.albums.length + 1,
    }
    const { error: err } = isNew
      ? await supabase.from('albums').insert({ ...payload, created_by: profile?.id ?? null })
      : await supabase.from('albums').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'album.create' : `album.${status}`, 'albums', id, { title: payload.title })
    refresh()
    return { error: null }
  }

  const deleteAlbum = async (id: string, title: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, albums: prev.albums.filter(a => a.id !== id) }))
      await recordAuditEvent(profile, true, 'album.delete', 'albums', id, { title })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('albums').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'album.delete', 'albums', id, { title })
    refresh()
    return { error: null }
  }

  // ─── MEMBERS & DIVISIONS CRUD ──────────────────────────────────────────────
  const saveMember = async (
    draft: Partial<Member> & { id?: string; division_ids?: string[] },
  ): Promise<{ error: string | null }> => {
    if (!draft.full_name?.trim() || !draft.role_title?.trim()) {
      return { error: 'Full name and role title are required.' }
    }
    const isNew = !draft.id
    const id = draft.id ?? `mbr-${Date.now()}`
    const now = new Date().toISOString()
    const divisions = draft.division_ids
      ? state.divisions.filter(d => draft.division_ids!.includes(d.id))
      : (draft.divisions ?? [])
    const portrait = draft.portrait_media_id
      ? state.mediaAssets.find(m => m.id === draft.portrait_media_id) ?? null
      : null

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const m: Member = {
        id,
        profile_id: draft.profile_id ?? null,
        full_name: draft.full_name.trim(),
        arabic_name: draft.arabic_name?.trim() ?? '',
        role_title: draft.role_title.trim(),
        bio: draft.bio?.trim() ?? '',
        quote: draft.quote?.trim() ?? '',
        portrait_media_id: draft.portrait_media_id ?? null,
        portrait_media: portrait,
        is_featured: Boolean(draft.is_featured),
        is_active: draft.is_active ?? true,
        sort_order: draft.sort_order ?? state.members.length + 1,
        created_at: draft.created_at ?? now,
        updated_at: now,
        divisions,
      }
      commitDemo(prev => ({
        ...prev,
        members: isNew ? [...prev.members, m] : prev.members.map(x => (x.id === id ? m : x)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'member.create' : 'member.update', 'members', id, { full_name: m.full_name })
      refresh()
      return { error: null }
    }

    const payload = {
      full_name: draft.full_name.trim(),
      arabic_name: draft.arabic_name?.trim() ?? '',
      role_title: draft.role_title.trim(),
      bio: draft.bio?.trim() ?? '',
      quote: draft.quote?.trim() ?? '',
      portrait_media_id: draft.portrait_media_id ?? null,
      is_featured: Boolean(draft.is_featured),
      is_active: draft.is_active ?? true,
      sort_order: draft.sort_order ?? state.members.length + 1,
    }
    const { error: err } = isNew
      ? await supabase.from('members').insert(payload)
      : await supabase.from('members').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'member.create' : 'member.update', 'members', id, { full_name: payload.full_name })
    refresh()
    return { error: null }
  }

  const deleteMember = async (id: string, name: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, members: prev.members.filter(m => m.id !== id) }))
      await recordAuditEvent(profile, true, 'member.delete', 'members', id, { full_name: name })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('members').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'member.delete', 'members', id, { full_name: name })
    refresh()
    return { error: null }
  }

  const saveDivision = async (draft: Partial<Division> & { id?: string }): Promise<{ error: string | null }> => {
    if (!draft.name?.trim()) return { error: 'Division name is required.' }
    const isNew = !draft.id
    const id = draft.id ?? `div-${Date.now()}`
    const now = new Date().toISOString()

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const d: Division = {
        id,
        slug: draft.slug?.trim() || slugify(draft.name),
        name: draft.name.trim(),
        arabic_name: draft.arabic_name?.trim() ?? '',
        description: draft.description?.trim() ?? '',
        sort_order: draft.sort_order ?? state.divisions.length + 1,
        created_at: draft.created_at ?? now,
        updated_at: now,
      }
      commitDemo(prev => ({
        ...prev,
        divisions: isNew ? [...prev.divisions, d] : prev.divisions.map(x => (x.id === id ? d : x)),
      }))
      await recordAuditEvent(profile, true, isNew ? 'division.create' : 'division.update', 'divisions', id, { name: d.name })
      refresh()
      return { error: null }
    }

    const payload = {
      slug: draft.slug?.trim() || slugify(draft.name),
      name: draft.name.trim(),
      arabic_name: draft.arabic_name?.trim() ?? '',
      description: draft.description?.trim() ?? '',
      sort_order: draft.sort_order ?? state.divisions.length + 1,
    }
    const { error: err } = isNew
      ? await supabase.from('divisions').insert(payload)
      : await supabase.from('divisions').update(payload).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, isNew ? 'division.create' : 'division.update', 'divisions', id, { name: payload.name })
    refresh()
    return { error: null }
  }

  const deleteDivision = async (id: string, name: string): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, divisions: prev.divisions.filter(d => d.id !== id) }))
      await recordAuditEvent(profile, true, 'division.delete', 'divisions', id, { name })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('divisions').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'division.delete', 'divisions', id, { name })
    refresh()
    return { error: null }
  }

  // ─── MEDIA LIBRARY ─────────────────────────────────────────────────────────
  const validateFile = (file: File): string | null => {
    if (!ALLOWED_MIME_PREFIXES.includes(file.type)) {
      return `Unsupported file type (${file.type || 'unknown'}). Allowed: JPEG, PNG, WebP, AVIF, MP4, WebM.`
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      return `File "${file.name}" exceeds 10 MB limit.`
    }
    return null
  }

  const uploadMediaAsset = async (
    file: File,
    meta: { alt_text?: string; caption?: string; bucket_name?: MediaAsset['bucket_name'] } = {},
  ): Promise<{ asset?: MediaAsset; error: string | null }> => {
    const vErr = validateFile(file)
    if (vErr) return { error: vErr }

    const bucket = meta.bucket_name ?? 'journal-media'
    const isVideo = file.type.startsWith('video/')
    const id = `med-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`

    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const objectUrl = URL.createObjectURL(file)
      const asset: MediaAsset = {
        id,
        bucket_name: bucket,
        storage_path: `demo/${file.name}`,
        file_name: file.name,
        mime_type: file.type,
        file_size_bytes: file.size,
        media_type: isVideo ? 'video' : 'image',
        width: null,
        height: null,
        duration_seconds: null,
        alt_text: meta.alt_text?.trim() || file.name,
        caption: meta.caption?.trim() || '',
        uploaded_by: profile?.id ?? null,
        is_published: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        signed_url: objectUrl,
      }
      commitDemo(prev => ({ ...prev, mediaAssets: [asset, ...prev.mediaAssets] }))
      await recordAuditEvent(profile, true, 'media.upload', 'media_assets', id, { file_name: file.name })
      refresh()
      return { asset, error: null }
    }

    try {
      const path = storagePath(profile?.id ?? 'anonymous', bucket, file.name)
      await uploadFile(bucket, path, file)
      const signed = await getSignedUrl(bucket, path)
      const { data, error: err } = await supabase
        .from('media_assets')
        .insert({
          bucket_name: bucket,
          storage_path: path,
          file_name: file.name,
          mime_type: file.type,
          file_size_bytes: file.size,
          media_type: isVideo ? 'video' : 'image',
          alt_text: meta.alt_text?.trim() || file.name,
          caption: meta.caption?.trim() || '',
          uploaded_by: profile?.id ?? null,
          is_published: true,
        })
        .select('*')
        .single()
      if (err) return { error: err.message }
      const asset = { ...(data as MediaAsset), signed_url: signed ?? undefined }
      await recordAuditEvent(profile, false, 'media.upload', 'media_assets', asset.id, { file_name: file.name })
      refresh()
      return { asset, error: null }
    } catch (e) {
      return { error: e instanceof Error ? e.message : 'Upload failed' }
    }
  }

  const updateMediaAsset = async (
    id: string,
    patch: Partial<Pick<MediaAsset, 'alt_text' | 'caption' | 'is_published'>>,
  ): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({
        ...prev,
        mediaAssets: prev.mediaAssets.map(m => (m.id === id ? { ...m, ...patch, updated_at: new Date().toISOString() } : m)),
      }))
      await recordAuditEvent(profile, true, 'media.update', 'media_assets', id, patch)
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('media_assets').update(patch).eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'media.update', 'media_assets', id, patch)
    refresh()
    return { error: null }
  }

  const deleteMediaAsset = async (id: string, fileName: string): Promise<{ error: string | null }> => {
    const ref = isMediaReferenced(id, state, settings?.hero_image_media_id)
    if (ref) {
      return { error: `Cannot delete "${fileName}" — currently referenced by ${ref}.` }
    }
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      commitDemo(prev => ({ ...prev, mediaAssets: prev.mediaAssets.filter(m => m.id !== id) }))
      await recordAuditEvent(profile, true, 'media.delete', 'media_assets', id, { file_name: fileName })
      refresh()
      return { error: null }
    }
    const { error: err } = await supabase.from('media_assets').delete().eq('id', id)
    if (err) return { error: err.message }
    await recordAuditEvent(profile, false, 'media.delete', 'media_assets', id, { file_name: fileName })
    refresh()
    return { error: null }
  }

  return {
    ...state,
    loading,
    error,
    refresh,
    saveJournal,
    deleteJournal,
    saveActivity,
    deleteActivity,
    saveTimelineEvent,
    deleteTimelineEvent,
    saveAlbum,
    deleteAlbum,
    saveMember,
    deleteMember,
    saveDivision,
    deleteDivision,
    uploadMediaAsset,
    updateMediaAsset,
    deleteMediaAsset,
  }
}
