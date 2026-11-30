/** Merge class names (Tailwind-safe). */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ')
}

/** Format a date string to a readable editorial format. */
export function formatDate(dateStr: string, opts?: Intl.DateTimeFormatOptions): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-GB', opts ?? { day: 'numeric', month: 'long', year: 'numeric' })
}

/** Format a date as compact archive index (e.g. "26.08.15"). */
export function archiveDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return ''
  const yy = String(d.getFullYear()).slice(2)
  const mm = String(d.getMonth() + 1).padStart(2, '0')
  const dd = String(d.getDate()).padStart(2, '0')
  return `${yy}.${mm}.${dd}`
}

/** Truncate text to a word boundary. */
export function truncate(text: string, maxLen = 120): string {
  if (text.length <= maxLen) return text
  return text.slice(0, text.lastIndexOf(' ', maxLen)) + '…'
}

/** Journal category to human label. */
export function categoryLabel(cat: string): string {
  const map: Record<string, string> = {
    behind_the_scenes: 'Behind the Scenes',
    random_moments:    'Random Moments',
    candid:            'Candid',
    little_stories:    'Little Stories',
    kifaah_notes:      'Kifaah Notes',
    photo_dumps:       'Photo Dumps',
    hall_of_moments:   'Hall of Moments',
  }
  return map[cat] ?? cat
}

/** Pluralise safely */
export function plural(n: number, word: string): string {
  return `${n} ${word}${n === 1 ? '' : 's'}`
}
