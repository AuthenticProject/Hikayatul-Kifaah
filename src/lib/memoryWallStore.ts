import type { GuestbookEntry } from '../types/database'
import { DEMO_PROFILE } from './demoData'

const STORAGE_KEY = 'kifaah_demo_memory_wall_v1'

const SEED_MEMORIES: GuestbookEntry[] = [
  {
    id: 'gb-01',
    author_id: 'demo-1',
    message: 'To the logistics team who stayed up till 3 AM during the orientation setup — your silent striving is the true backbone of KIIFAH. Baraka Allahu feekum.',
    section: 'community',
    status: 'approved',
    moderated_by: null,
    moderation_note: '',
    moderated_at: null,
    created_at: '2026-10-12T14:30:00Z',
    updated_at: '',
    author: { ...DEMO_PROFILE, full_name: '[DEMO] Ali Placeholder', role_code: 'contributor' },
  },
  {
    id: 'gb-02',
    author_id: 'demo-2',
    message: 'Every meeting reveals a deeper sense of brotherhood. Four months will pass in the blink of an eye, but what we forge together will remain.',
    section: 'community',
    status: 'approved',
    moderated_by: null,
    moderation_note: '',
    moderated_at: null,
    created_at: '2026-10-28T09:15:00Z',
    updated_at: '',
    author: { ...DEMO_PROFILE, full_name: '[DEMO] Siti Placeholder', role_code: 'editor' },
  },
  {
    id: 'gb-03',
    author_id: 'demo-3',
    message: 'Proud to see the chronicle alive. Let us document each moment with honesty and pride in our collective work.',
    section: 'community',
    status: 'approved',
    moderated_by: null,
    moderation_note: '',
    moderated_at: null,
    created_at: '2026-11-16T18:00:00Z',
    updated_at: '',
    author: { ...DEMO_PROFILE, full_name: '[DEMO] Ahmad Placeholder', role_code: 'super_admin' },
  },
]

export function loadDemoMemories(): GuestbookEntry[] {
  if (typeof window === 'undefined') return SEED_MEMORIES
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return SEED_MEMORIES
    const parsed = JSON.parse(raw) as GuestbookEntry[]
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEED_MEMORIES
  } catch {
    return SEED_MEMORIES
  }
}

export function saveDemoMemories(entries: GuestbookEntry[]): void {
  if (typeof window === 'undefined') return
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // Ignore storage quota issues
  }
}
