import { describe, it, expect } from 'vitest'
import { isMediaReferenced, slugify } from '../lib/cmsStore'
import { DEMO_ACTIVITIES, DEMO_ALBUMS, DEMO_JOURNAL_ENTRIES, DEMO_MEMBERS } from '../lib/demoData'

describe('CMS helpers', () => {
  it('slugifies titles cleanly', () => {
    expect(slugify('First Week — Orientasi & Gathering!')).toBe('first-week-orientasi-gathering')
  })

  it('blocks deletion of media referenced by activities, journals, albums, members, or hero', () => {
    const state = {
      activities: DEMO_ACTIVITIES,
      journals: DEMO_JOURNAL_ENTRIES,
      albums: DEMO_ALBUMS,
      members: DEMO_MEMBERS,
    }
    expect(isMediaReferenced('med-act-01', state)).toContain('Activity:')
    expect(isMediaReferenced('med-jnl-01', state)).toContain('Journal:')
    expect(isMediaReferenced('med-alb-01', state)).toContain('Album:')
    expect(isMediaReferenced('med-mbr-01', state)).toContain('Member:')
    expect(isMediaReferenced('med-hero-99', state, 'med-hero-99')).toBe('Homepage Hero')
    expect(isMediaReferenced('med-unreferenced', state)).toBeNull()
  })
})
