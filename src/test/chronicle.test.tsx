// src/test/chronicle.test.tsx
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import {
  isSectionVisible,
  isSectionFuture,
  activePulse,
  formatCountdown,
  DEFAULT_SECTION_VISIBILITY,
} from '../lib/chronicle'
import { SectionPlaceholder } from '../components/editorial/SectionPlaceholder'

describe('chronicle helpers', () => {
  it('marks hidden sections as not visible', () => {
    expect(isSectionVisible('hidden')).toBe(false)
    expect(isSectionVisible('available')).toBe(true)
    expect(isSectionVisible('ongoing')).toBe(true)
    expect(isSectionVisible('coming_later')).toBe(true)
  })

  it('identifies coming_later as future', () => {
    expect(isSectionFuture('coming_later')).toBe(true)
    expect(isSectionFuture('ongoing')).toBe(false)
  })

  it('activates pulse only for ongoing sections', () => {
    expect(activePulse('ongoing')).toBe(true)
    expect(activePulse('available')).toBe(false)
    expect(activePulse('coming_later')).toBe(false)
  })

  it('formats countdown days cleanly', () => {
    expect(formatCountdown(0)).toBe('Today')
    expect(formatCountdown(1)).toBe('1 day to go')
    expect(formatCountdown(14)).toBe('14 days to go')
  })

  it('defaults legacy to coming_later while committee is active', () => {
    expect(DEFAULT_SECTION_VISIBILITY.legacy).toBe('coming_later')
    expect(DEFAULT_SECTION_VISIBILITY.journey).toBe('ongoing')
  })
})

describe('SectionPlaceholder', () => {
  it('renders ongoing editorial message', () => {
    render(<SectionPlaceholder availability="ongoing" sectionName="05 — Journal" />)
    expect(screen.getByText('Still Being Written')).toBeInTheDocument()
    expect(screen.getByText('Actively being updated')).toBeInTheDocument()
  })

  it('renders coming_later editorial message', () => {
    render(<SectionPlaceholder availability="coming_later" sectionName="08 — Legacy" />)
    expect(screen.getByText('This Chapter is Yet to Come')).toBeInTheDocument()
  })

  it('renders nothing for available sections', () => {
    const { container } = render(<SectionPlaceholder availability="available" sectionName="Identity" />)
    expect(container).toBeEmptyDOMElement()
  })
})
