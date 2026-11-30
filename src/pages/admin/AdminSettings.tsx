import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { Button } from '../../components/ui/Button'
import { Badge } from '../../components/ui/Badge'
import {
  DEFAULT_SECTION_VISIBILITY,
  STAGE_LABELS,
  AVAILABILITY_LABELS,
  type CommitteeStage,
  type SectionAvailability,
  type SectionKey,
  type SectionVisibility,
} from '../../lib/chronicle'

const SECTIONS: { key: SectionKey; label: string }[] = [
  { key: 'identity',  label: 'Identity' },
  { key: 'people',    label: 'People' },
  { key: 'journey',   label: 'Journey' },
  { key: 'journal',   label: 'Journal' },
  { key: 'archive',   label: 'Archive' },
  { key: 'community', label: 'Community' },
  { key: 'legacy',    label: 'Legacy' },
]

const AVAIL_OPTIONS: SectionAvailability[] = ['available', 'ongoing', 'coming_later', 'hidden']
const STAGES: CommitteeStage[] = ['forming', 'active', 'final_stretch', 'post_event', 'archived']

export default function AdminSettings() {
  const { settings, isSuperAdmin, updateSettings } = useAuth()
  const [confirmArchive, setConfirmArchive] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')

  const [stage, setStage] = useState<CommitteeStage>(settings?.committee_stage ?? 'active')
  const [vis, setVis] = useState<SectionVisibility>(settings?.section_visibility ?? DEFAULT_SECTION_VISIBILITY)
  const [heroMsg, setHeroMsg] = useState(settings?.hero_message ?? 'The story is still being written.')
  const [showCountdown, setShowCountdown] = useState(settings?.show_countdown ?? false)
  const [countdownLabel, setCountdownLabel] = useState(settings?.countdown_label ?? 'Main Event')
  const [countdownDate, setCountdownDate] = useState(settings?.countdown_target_date ?? '')

  if (!isSuperAdmin) return null

  const archiveMode = settings?.archive_mode ?? false
  const committeeStillActive = stage === 'forming' || stage === 'active' || stage === 'final_stretch'

  const saveLivingChronicle = async () => {
    const { error } = await updateSettings({
      committee_stage: stage,
      section_visibility: vis,
      hero_message: heroMsg,
      show_countdown: showCountdown,
      countdown_label: countdownLabel,
      countdown_target_date: countdownDate || null,
    })
    setSavedMsg(error ? `Error: ${error}` : 'Living Chronicle settings saved.')
    setTimeout(() => setSavedMsg(''), 3000)
  }

  const toggleArchiveMode = async (enable: boolean) => {
    await updateSettings({
      archive_mode: enable,
      archive_mode_activated_at: enable ? new Date().toISOString() : null,
      committee_stage: enable ? 'archived' : stage,
    })
    setConfirmArchive(false)
  }

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="font-display text-3xl text-[#111D20]">System Settings</h1>
        <p className="text-[#526266] text-sm mt-1">
          Configure Living Chronicle visibility, committee stage, countdown, and archive mode.
        </p>
      </div>

      {savedMsg && (
        <div role="status" className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-800 text-sm">
          {savedMsg}
        </div>
      )}

      {/* Living Chronicle Configuration */}
      <section className="border border-[#DCE3E5] rounded-sm p-6 space-y-6 bg-white">
        <div>
          <h2 className="font-medium text-[#111D20]">Living Chronicle Stage & Visibility</h2>
          <p className="text-xs text-[#526266] mt-0.5">
            Update what members see as the committee progresses — no deployment needed.
          </p>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">
            Committee Stage
          </label>
          <select
            value={stage}
            onChange={e => setStage(e.target.value as CommitteeStage)}
            className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#006071]"
          >
            {STAGES.map(s => (
              <option key={s} value={s}>{STAGE_LABELS[s]}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">
            Dashboard Hero Message
          </label>
          <input
            type="text"
            value={heroMsg}
            onChange={e => setHeroMsg(e.target.value)}
            className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#006071]"
          />
        </div>

        {/* Section Visibility Matrix */}
        <div>
          <p className="text-xs font-medium text-[#526266] uppercase tracking-wide mb-2">
            Section Availability
          </p>
          <div className="divide-y divide-[#DCE3E5] border border-[#DCE3E5] rounded-sm">
            {SECTIONS.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between px-4 py-2.5 text-sm">
                <span className="font-medium text-[#111D20]">{label}</span>
                <select
                  value={vis[key]}
                  onChange={e => setVis(prev => ({ ...prev, [key]: e.target.value as SectionAvailability }))}
                  aria-label={`${label} availability`}
                  className="border border-[#DCE3E5] rounded-sm px-2.5 py-1 text-xs bg-white focus:outline-none focus:border-[#006071]"
                >
                  {AVAIL_OPTIONS.map(o => (
                    <option key={o} value={o}>{AVAILABILITY_LABELS[o]}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Countdown Configuration */}
        <div className="space-y-3 pt-2 border-t border-[#DCE3E5]">
          <label className="flex items-center gap-2 text-sm font-medium text-[#111D20] cursor-pointer">
            <input
              type="checkbox"
              checked={showCountdown}
              onChange={e => setShowCountdown(e.target.checked)}
              className="accent-[#006071]"
            />
            Show Event Countdown on Dashboard
          </label>
          {showCountdown && (
            <div className="grid sm:grid-cols-2 gap-3 pl-6">
              <div>
                <label className="block text-xs text-[#526266] mb-1">Milestone Label</label>
                <input
                  type="text"
                  value={countdownLabel}
                  onChange={e => setCountdownLabel(e.target.value)}
                  className="w-full border border-[#DCE3E5] rounded-sm px-3 py-1.5 text-sm bg-white"
                />
              </div>
              <div>
                <label className="block text-xs text-[#526266] mb-1">Target Date</label>
                <input
                  type="date"
                  value={countdownDate}
                  onChange={e => setCountdownDate(e.target.value)}
                  className="w-full border border-[#DCE3E5] rounded-sm px-3 py-1.5 text-sm bg-white"
                />
              </div>
            </div>
          )}
        </div>

        <Button onClick={saveLivingChronicle} size="sm">
          Save Living Chronicle Settings
        </Button>
      </section>

      {/* Archive Mode */}
      <section className="border border-[#DCE3E5] rounded-sm p-6 space-y-4 bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-medium text-[#111D20]">Archive Mode (Read-Only Preservation)</h2>
            <p className="text-sm text-[#526266] mt-0.5">
              Do NOT activate while the committee is still active. Only enable after the committee period concludes.
            </p>
          </div>
          <Badge variant={archiveMode ? 'orange' : 'neutral'}>{archiveMode ? 'Active' : 'Inactive'}</Badge>
        </div>

        {committeeStillActive && !archiveMode && (
          <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-sm px-3 py-2">
            Committee stage is currently <strong>{STAGE_LABELS[stage]}</strong>. Archive Mode should remain inactive until post-event completion.
          </p>
        )}

        {!archiveMode ? (
          !confirmArchive ? (
            <Button variant="danger" size="sm" onClick={() => setConfirmArchive(true)}>
              Activate Archive Mode
            </Button>
          ) : (
            <div className="p-3 bg-red-50 border border-red-200 rounded-sm text-sm text-red-800 space-y-3">
              <p><strong>Are you sure?</strong> This will disable submissions, publishing, and content creation for all non-admin users.</p>
              <div className="flex gap-2">
                <Button variant="danger" size="sm" onClick={() => toggleArchiveMode(true)}>
                  Confirm — Activate Archive Mode
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setConfirmArchive(false)}>Cancel</Button>
              </div>
            </div>
          )
        ) : (
          <Button variant="secondary" size="sm" onClick={() => toggleArchiveMode(false)}>
            Deactivate Archive Mode
          </Button>
        )}
      </section>
    </div>
  )
}
