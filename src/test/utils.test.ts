// src/test/utils.test.ts
import { describe, it, expect } from 'vitest'
import { cn, archiveDate, truncate, categoryLabel, plural } from '../lib/utils'

describe('cn', () => {
  it('merges class strings', () => {
    expect(cn('a', 'b')).toBe('a b')
  })
  it('filters falsy values', () => {
    expect(cn('a', false, null, undefined, 'b')).toBe('a b')
  })
})

describe('archiveDate', () => {
  it('formats 2026-08-15 as 26.08.15', () => {
    expect(archiveDate('2026-08-15')).toBe('26.08.15')
  })
  it('returns empty string for invalid date', () => {
    expect(archiveDate('not-a-date')).toBe('')
  })
})

describe('truncate', () => {
  it('leaves short text unchanged', () => {
    expect(truncate('Hello', 120)).toBe('Hello')
  })
  it('truncates long text at word boundary', () => {
    const text = Array(30).fill('word').join(' ')
    const result = truncate(text, 50)
    expect(result.length).toBeLessThanOrEqual(53) // some tolerance for ellipsis
    expect(result.endsWith('…')).toBe(true)
  })
})

describe('categoryLabel', () => {
  it('maps behind_the_scenes correctly', () => {
    expect(categoryLabel('behind_the_scenes')).toBe('Behind the Scenes')
  })
  it('returns unknown category as-is', () => {
    expect(categoryLabel('unknown_cat')).toBe('unknown_cat')
  })
})

describe('plural', () => {
  it('uses singular for 1', () => {
    expect(plural(1, 'file')).toBe('1 file')
  })
  it('uses plural for 0 and 2+', () => {
    expect(plural(0, 'file')).toBe('0 files')
    expect(plural(5, 'file')).toBe('5 files')
  })
})
