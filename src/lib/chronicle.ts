// src/lib/chronicle.ts
// Living Chronicle content availability system.
// Every section can independently be: available | ongoing | coming_later | hidden

export type SectionAvailability = 'available' | 'ongoing' | 'coming_later' | 'hidden'
export type CommitteeStage = 'forming' | 'active' | 'final_stretch' | 'post_event' | 'archived'

export type SectionKey = 'identity' | 'people' | 'journey' | 'journal' | 'archive' | 'community' | 'legacy'

export interface SectionVisibility {
  identity:  SectionAvailability
  people:    SectionAvailability
  journey:   SectionAvailability
  journal:   SectionAvailability
  archive:   SectionAvailability
  community: SectionAvailability
  legacy:    SectionAvailability
}

export const DEFAULT_SECTION_VISIBILITY: SectionVisibility = {
  identity:  'available',
  people:    'available',
  journey:   'ongoing',
  journal:   'ongoing',
  archive:   'ongoing',
  community: 'available',
  legacy:    'coming_later',
}

export const STAGE_LABELS: Record<CommitteeStage, string> = {
  forming:       'Committee Forming',
  active:        'Active Period',
  final_stretch: 'Final Stretch',
  post_event:    'Post-Event',
  archived:      'Archived',
}

/** Human label for each availability state */
export const AVAILABILITY_LABELS: Record<SectionAvailability, string> = {
  available:    'Available',
  ongoing:      'Ongoing',
  coming_later: 'Coming Later',
  hidden:       'Hidden',
}

/** Editorial placeholder copy for each availability state */
export const AVAILABILITY_COPY: Record<SectionAvailability, { title: string; subtitle: string; icon: string }> = {
  available: {
    title: 'Content Available',
    subtitle: '',
    icon: '◉',
  },
  ongoing: {
    title: 'Still Being Written',
    subtitle: 'This chapter is actively growing — more content will appear as it is documented and reviewed.',
    icon: '◎',
  },
  coming_later: {
    title: 'This Chapter is Yet to Come',
    subtitle: 'The committee is still on its journey. This section will come to life when the time is right.',
    icon: '○',
  },
  hidden: {
    title: 'Not Available',
    subtitle: '',
    icon: '—',
  },
}

/** True if the section should render content */
export function isSectionVisible(avail: SectionAvailability): boolean {
  return avail !== 'hidden'
}

/** True if the section is in an "empty with placeholder" state */
export function isSectionFuture(avail: SectionAvailability): boolean {
  return avail === 'coming_later'
}

/** Returns a progress-style indicator string for active sections */
export function activePulse(avail: SectionAvailability): boolean {
  return avail === 'ongoing'
}

/** Compute the current week of the committee (1-indexed) */
export function committeeWeek(startDate: string): number {
  const start = new Date(startDate)
  const now = new Date()
  if (now < start) return 0
  return Math.floor((now.getTime() - start.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 1
}

/** Compute days remaining until end date (clamped to 0) */
export function daysRemaining(endDate: string): number {
  const end = new Date(endDate)
  const now = new Date()
  return Math.max(0, Math.ceil((end.getTime() - now.getTime()) / (24 * 60 * 60 * 1000)))
}

/** Format a countdown label */
export function formatCountdown(days: number): string {
  if (days === 0) return 'Today'
  if (days === 1) return '1 day to go'
  return `${days} days to go`
}
