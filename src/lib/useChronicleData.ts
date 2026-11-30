import { useCallback, useEffect, useState } from 'react'
import { IS_SUPABASE_CONFIGURED, supabase } from './supabase'
import { useAuth } from '../contexts/AuthContext'
import {
  DEMO_ACTIVITIES,
  DEMO_DIVISIONS,
  DEMO_JOURNAL_ENTRIES,
  DEMO_MEMBERS,
  DEMO_TIMELINE,
} from './demoData'
import { loadDemoMemories, saveDemoMemories } from './memoryWallStore'
import type {
  Activity,
  Division,
  GuestbookEntry,
  GuestbookStatus,
  JournalEntry,
  Member,
  TimelineEvent,
} from '../types/database'

interface QueryState<T> {
  data: T
  loading: boolean
  error: string | null
  refresh: () => void
}

export function useTimelineEvents(includeDrafts = false): QueryState<TimelineEvent[]> {
  const { isDemoMode } = useAuth()
  const [data, setData] = useState<TimelineEvent[]>(() =>
    includeDrafts ? DEMO_TIMELINE : DEMO_TIMELINE.filter(e => e.status === 'published')
  )
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const refresh = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      setData(includeDrafts ? DEMO_TIMELINE : DEMO_TIMELINE.filter(e => e.status === 'published'))
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    let q = supabase
      .from('timeline_events')
      .select('*, activity:activities(*, cover_media:media_assets(*)), journal_entry:journal_entries(*, cover_media:media_assets(*))')
      .order('sort_order', { ascending: true })
    if (!includeDrafts) q = q.eq('status', 'published')
    q.then(({ data: rows, error: err }) => {
      if (cancelled) return
      if (err) setError(err.message)
      else setData((rows as TimelineEvent[]) ?? [])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode, includeDrafts, tick])

  return { data, loading, error, refresh }
}

export function useActivities(includeDrafts = false): QueryState<Activity[]> {
  const { isDemoMode } = useAuth()
  const [data, setData] = useState<Activity[]>(() =>
    includeDrafts ? DEMO_ACTIVITIES : DEMO_ACTIVITIES.filter(a => a.status === 'published')
  )
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const refresh = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      setData(includeDrafts ? DEMO_ACTIVITIES : DEMO_ACTIVITIES.filter(a => a.status === 'published'))
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    let q = supabase
      .from('activities')
      .select('*, cover_media:media_assets(*)')
      .order('activity_date', { ascending: true })
    if (!includeDrafts) q = q.eq('status', 'published')
    q.then(({ data: rows, error: err }) => {
      if (cancelled) return
      if (err) setError(err.message)
      else setData((rows as Activity[]) ?? [])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode, includeDrafts, tick])

  return { data, loading, error, refresh }
}

export function useJournalEntries(includeDrafts = false): QueryState<JournalEntry[]> {
  const { isDemoMode } = useAuth()
  const [data, setData] = useState<JournalEntry[]>(() =>
    includeDrafts ? DEMO_JOURNAL_ENTRIES : DEMO_JOURNAL_ENTRIES.filter(e => e.status === 'published')
  )
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const refresh = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      setData(includeDrafts ? DEMO_JOURNAL_ENTRIES : DEMO_JOURNAL_ENTRIES.filter(e => e.status === 'published'))
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    let q = supabase
      .from('journal_entries')
      .select('*, cover_media:media_assets(*)')
      .order('entry_date', { ascending: false })
    if (!includeDrafts) q = q.eq('status', 'published')
    q.then(({ data: rows, error: err }) => {
      if (cancelled) return
      if (err) setError(err.message)
      else setData((rows as JournalEntry[]) ?? [])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode, includeDrafts, tick])

  return { data, loading, error, refresh }
}

export function usePeopleDirectory(): {
  members: Member[]
  divisions: Division[]
  loading: boolean
  error: string | null
} {
  const { isDemoMode } = useAuth()
  const [members, setMembers] = useState<Member[]>(DEMO_MEMBERS)
  const [divisions, setDivisions] = useState<Division[]>(DEMO_DIVISIONS)
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      setMembers(DEMO_MEMBERS)
      setDivisions(DEMO_DIVISIONS)
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    Promise.all([
      supabase
        .from('members')
        .select('*, portrait_media:media_assets(*)')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase.from('divisions').select('*').order('sort_order', { ascending: true }),
    ]).then(([mRes, dRes]) => {
      if (cancelled) return
      if (mRes.error) setError(mRes.error.message)
      else if (dRes.error) setError(dRes.error.message)
      else {
        setMembers((mRes.data as Member[]) ?? [])
        setDivisions((dRes.data as Division[]) ?? [])
      }
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode])

  return { members, divisions, loading, error }
}

export function useMemoryWall(includeAllStatuses = false) {
  const { isDemoMode, profile } = useAuth()
  const [entries, setEntries] = useState<GuestbookEntry[]>(() => {
    const all = loadDemoMemories()
    return includeAllStatuses ? all : all.filter(e => e.status === 'approved')
  })
  const [loading, setLoading] = useState(!isDemoMode && IS_SUPABASE_CONFIGURED)
  const [error, setError] = useState<string | null>(null)
  const [tick, setTick] = useState(0)

  const refresh = useCallback(() => setTick(t => t + 1), [])

  useEffect(() => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const all = loadDemoMemories()
      setEntries(includeAllStatuses ? all : all.filter(e => e.status === 'approved'))
      setLoading(false)
      return
    }
    let cancelled = false
    setLoading(true)
    setError(null)
    let q = supabase
      .from('guestbook_entries')
      .select('*, author:profiles(*)')
      .order('created_at', { ascending: false })
    if (!includeAllStatuses) q = q.eq('status', 'approved')
    q.then(({ data: rows, error: err }) => {
      if (cancelled) return
      if (err) setError(err.message)
      else setEntries((rows as GuestbookEntry[]) ?? [])
      setLoading(false)
    })
    return () => { cancelled = true }
  }, [isDemoMode, includeAllStatuses, tick])

  const submitMemory = async (message: string): Promise<{ error: string | null }> => {
    const trimmed = message.trim()
    if (trimmed.length < 3 || trimmed.length > 600) {
      return { error: 'Message must be between 3 and 600 characters.' }
    }
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const all = loadDemoMemories()
      const newEntry: GuestbookEntry = {
        id: `gb-${Date.now()}`,
        author_id: profile?.id ?? 'demo-user',
        message: trimmed,
        section: 'community',
        status: 'pending',
        moderated_by: null,
        moderation_note: '',
        moderated_at: null,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        author: profile ?? undefined,
      }
      const next = [newEntry, ...all]
      saveDemoMemories(next)
      setEntries(includeAllStatuses ? next : next.filter(e => e.status === 'approved'))
      return { error: null }
    }
    const { error: err } = await supabase.from('guestbook_entries').insert({
      author_id: profile?.id,
      message: trimmed,
      section: 'community',
      status: 'pending',
    })
    if (err) return { error: err.message }
    refresh()
    return { error: null }
  }

  const moderateMemory = async (id: string, status: GuestbookStatus, note = ''): Promise<{ error: string | null }> => {
    if (isDemoMode || !IS_SUPABASE_CONFIGURED) {
      const all = loadDemoMemories()
      const next = all.map(e =>
        e.id === id
          ? {
              ...e,
              status,
              moderation_note: note,
              moderated_by: profile?.id ?? null,
              moderated_at: new Date().toISOString(),
            }
          : e
      )
      saveDemoMemories(next)
      setEntries(includeAllStatuses ? next : next.filter(e => e.status === 'approved'))
      return { error: null }
    }
    const { error: err } = await supabase
      .from('guestbook_entries')
      .update({
        status,
        moderation_note: note,
        moderated_by: profile?.id,
        moderated_at: new Date().toISOString(),
      })
      .eq('id', id)
    if (err) return { error: err.message }
    refresh()
    return { error: null }
  }

  return { entries, loading, error, refresh, submitMemory, moderateMemory }
}
