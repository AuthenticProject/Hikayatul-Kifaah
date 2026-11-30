import { useState, type FormEvent } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { GuestbookCard } from '../components/editorial/GuestbookCard'
import { Button } from '../components/ui/Button'
import { useAuth } from '../contexts/AuthContext'
import type { GuestbookEntry } from '../types/database'
import { DEMO_PROFILE } from '../lib/demoData'
import { Send, CheckCircle2, ShieldAlert } from 'lucide-react'

const DEMO_ENTRIES: GuestbookEntry[] = [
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

export default function CommunityPage() {
  const { profile } = useAuth()
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (message.trim().length < 3) return
    setSubmitted(true)
    setMessage('')
  }

  return (
    <AppShell>
      <EditorialHero
        title="Community Telegrams"
        arabicTitle="رسائل وشهادات المجتمع"
        badge="KIIFAH · Moderated Guestbook"
        subtitle="Reflections, words of gratitude, and fraternal messages exchanged throughout the committee's active journey."
        archiveIndex="07 — COMMUNITY"
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-16">
        {/* Guestbook Submission Desk */}
        <section className="bg-white border border-[#DCE3E5] p-8 md:p-10 space-y-6">
          <div className="border-b border-[#DCE3E5] pb-4">
            <span className="text-[10px] archive-index text-[#006071] font-bold block mb-1">FIELD TELEGRAM DESK</span>
            <h2 className="font-display text-3xl text-[#111D20]">Transmit a Committee Message</h2>
            <p className="text-xs text-[#526266] mt-1">
              All submissions are strictly moderated by editors to preserve institutional decorum. Direct messaging is disabled by design.
            </p>
          </div>

          {submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <CheckCircle2 size={16} className="text-emerald-700" />
                Telegram Recorded & Queued for Moderation
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Thank you, {profile?.full_name}. Your message has been sent to the Editorial Review Desk. Once reviewed, it will appear in the public dispatch feed.
              </p>
              <Button size="sm" variant="secondary" onClick={() => setSubmitted(false)} className="mt-3">
                Send Another Dispatch
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              <div>
                <label htmlFor="message-box" className="block text-xs font-semibold text-[#111D20] archive-index mb-2">
                  TELEGRAM MESSAGE BODY (3 – 600 CHARACTERS)
                </label>
                <textarea
                  id="message-box"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  maxLength={600}
                  minLength={3}
                  rows={4}
                  required
                  placeholder="Record your reflection, express gratitude to a squad, or leave an encouraging note for fellow cadre…"
                  className="w-full border border-[#DCE3E5] rounded-none p-4 text-sm bg-[#F8F8F8] focus:bg-white focus:outline-none focus:border-[#006071] resize-none leading-relaxed transition-colors"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                <div className="flex items-center gap-2 text-[#526266]">
                  <ShieldAlert size={14} className="text-[#006071]" />
                  <span>Submitting as: <strong>{profile?.full_name}</strong></span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[11px] text-[#526266]">{message.length} / 600</span>
                  <Button type="submit" disabled={message.trim().length < 3} className="gap-2">
                    <Send size={13} />
                    <span>Submit Telegram</span>
                  </Button>
                </div>
              </div>
            </form>
          )}
        </section>

        {/* Telegrams Feed */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-[#DCE3E5] pb-3">
            <div>
              <span className="archive-index text-[#006071] font-bold">DISPATCH ARCHIVE</span>
              <h2 className="font-display text-3xl text-[#111D20] mt-1">
                Approved Dispatches ({DEMO_ENTRIES.length})
              </h2>
            </div>
          </div>

          <div className="space-y-6">
            {DEMO_ENTRIES.map((entry, idx) => (
              <GuestbookCard key={entry.id} entry={entry} index={idx + 1} />
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  )
}
