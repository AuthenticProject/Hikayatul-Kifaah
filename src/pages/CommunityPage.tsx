import { useState, type FormEvent } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { GuestbookCard } from '../components/editorial/GuestbookCard'
import { Button } from '../components/ui/Button'
import { useAuth } from '../contexts/AuthContext'
import { useMemoryWall } from '../lib/useChronicleData'
import { Send, CheckCircle2, ShieldAlert, AlertCircle } from 'lucide-react'

const COOLDOWN_MS = 30_000

export default function CommunityPage() {
  const { profile, settings, isAuthenticated } = useAuth()
  const { entries, loading, error, submitMemory } = useMemoryWall(false)
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formError, setFormError] = useState('')
  const [lastSubmitAt, setLastSubmitAt] = useState(0)

  const archiveMode = settings?.archive_mode ?? false

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setFormError('')
    const trimmed = message.trim()
    if (trimmed.length < 3 || trimmed.length > 600) {
      setFormError('Message must be between 3 and 600 characters.')
      return
    }
    const now = Date.now()
    if (now - lastSubmitAt < COOLDOWN_MS) {
      const waitSec = Math.ceil((COOLDOWN_MS - (now - lastSubmitAt)) / 1000)
      setFormError(`Please wait ${waitSec}s before sending another memory.`)
      return
    }
    setSubmitting(true)
    const { error: err } = await submitMemory(trimmed)
    setSubmitting(false)
    if (err) {
      setFormError(err)
      return
    }
    setLastSubmitAt(now)
    setSubmitted(true)
    setMessage('')
  }

  return (
    <AppShell>
      <EditorialHero
        title="Memory Wall & Telegrams"
        arabicTitle="رسائل وشهادات المجتمع"
        badge="KIIFAH · Moderated Memory Wall"
        subtitle="Reflections, words of gratitude, and fraternal memories exchanged throughout the committee's active journey."
        archiveIndex="07 — MEMORY WALL"
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-16">
        {/* Memory Wall Submission Desk */}
        <section className="bg-white border border-[#DCE3E5] p-8 md:p-10 space-y-6">
          <div className="border-b border-[#DCE3E5] pb-4">
            <span className="text-[10px] archive-index text-[#006071] font-bold block mb-1">FIELD TELEGRAM DESK</span>
            <h2 className="font-display text-3xl text-[#111D20]">Leave a Memory or Note</h2>
            <p className="text-xs text-[#526266] mt-1">
              All submissions are moderated by editors before publication to preserve institutional decorum.
            </p>
          </div>

          {archiveMode ? (
            <div className="p-4 bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              Archive Mode is active — new Memory Wall submissions are closed.
            </div>
          ) : !isAuthenticated ? (
            <div className="p-4 bg-[#F8F8F8] border border-[#DCE3E5] text-[#526266] text-xs">
              Sign in as an authorized committee member to submit a memory.
            </div>
          ) : submitted ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-emerald-900 space-y-2">
              <div className="flex items-center gap-2 font-semibold text-sm">
                <CheckCircle2 size={16} className="text-emerald-700" />
                Memory Recorded &amp; Queued for Moderation
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Thank you, {profile?.full_name}. Your message has been sent to the Editorial Review Desk. Once approved by an editor, it will appear on the Memory Wall.
              </p>
              <Button size="sm" variant="secondary" onClick={() => setSubmitted(false)} className="mt-3">
                Write Another Memory
              </Button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-4">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2">
                  <AlertCircle size={14} /> {formError}
                </div>
              )}
              <div>
                <label htmlFor="message-box" className="block text-xs font-semibold text-[#111D20] archive-index mb-2">
                  MEMORY OR TELEGRAM BODY (3 – 600 CHARACTERS)
                </label>
                <textarea
                  id="message-box"
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  maxLength={600}
                  minLength={3}
                  rows={4}
                  required
                  placeholder="Record a memory, express gratitude to a squad, or leave an encouraging note for fellow cadre…"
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
                  <Button type="submit" disabled={message.trim().length < 3 || submitting} className="gap-2">
                    <Send size={13} />
                    <span>{submitting ? 'Submitting…' : 'Submit Memory'}</span>
                  </Button>
                </div>
              </div>
            </form>
          )}
        </section>

        {/* Approved Memories Feed */}
        <section className="space-y-6">
          <div className="flex items-end justify-between border-b border-[#DCE3E5] pb-3">
            <div>
              <span className="archive-index text-[#006071] font-bold">DISPATCH ARCHIVE</span>
              <h2 className="font-display text-3xl text-[#111D20] mt-1">
                Approved Memories ({entries.length})
              </h2>
            </div>
          </div>

          {error ? (
            <div className="p-6 bg-red-50 border border-red-200 text-red-800 text-sm">
              Failed to load memories: {error}
            </div>
          ) : loading ? (
            <div className="space-y-4">
              {[1, 2].map(n => (
                <div key={n} className="h-32 bg-white border border-[#DCE3E5] animate-shimmer" />
              ))}
            </div>
          ) : entries.length === 0 ? (
            <div className="p-10 text-center bg-white border border-dashed border-[#DCE3E5] text-sm text-[#526266]">
              No approved memories yet. Be the first to leave a note for the committee.
            </div>
          ) : (
            <div className="space-y-6">
              {entries.map((entry, idx) => (
                <GuestbookCard key={entry.id} entry={entry} index={idx + 1} />
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  )
}
