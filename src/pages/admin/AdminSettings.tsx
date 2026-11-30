import { useState } from 'react'
import { useAuth } from '../../contexts/AuthContext'
import { useCmsData, recordAuditEvent } from '../../lib/cmsStore'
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
import { Eye, ArrowUp, ArrowDown } from 'lucide-react'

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
  const { settings, isAdmin, isSuperAdmin, isDemoMode, profile, updateSettings } = useAuth()
  const { mediaAssets, activities, journals, albums } = useCmsData()

  const [confirmArchive, setConfirmArchive] = useState(false)
  const [savedMsg, setSavedMsg] = useState('')
  const [showPreview, setShowPreview] = useState(false)

  const [stage, setStage] = useState<CommitteeStage>(settings?.committee_stage ?? 'active')
  const [vis, setVis] = useState<SectionVisibility>(settings?.section_visibility ?? DEFAULT_SECTION_VISIBILITY)
  const [heroTitle, setHeroTitle] = useState(settings?.chronicle_title ?? 'Hikayatul Kifaah')
  const [heroTagline, setHeroTagline] = useState(settings?.chronicle_tagline ?? 'Every struggle has a story worth remembering.')
  const [heroMsg, setHeroMsg] = useState(settings?.hero_message ?? 'The story is still being written.')
  const [heroMediaId, setHeroMediaId] = useState<string>(settings?.hero_image_media_id ?? '')
  const [featuredActivityIds, setFeaturedActivityIds] = useState<string[]>(settings?.featured_activity_ids ?? [])
  const [featuredJournalIds, setFeaturedJournalIds] = useState<string[]>(settings?.featured_journal_ids ?? [])
  const [featuredAlbumIds, setFeaturedAlbumIds] = useState<string[]>(settings?.featured_album_ids ?? [])
  const [sectionOrder, setSectionOrder] = useState<string[]>(settings?.section_order ?? ['journey', 'journal', 'people', 'archive'])
  const [showCountdown, setShowCountdown] = useState(settings?.show_countdown ?? false)
  const [countdownLabel, setCountdownLabel] = useState(settings?.countdown_label ?? 'Main Event')
  const [countdownDate, setCountdownDate] = useState(settings?.countdown_target_date ?? '')

  if (!isAdmin) return null

  const archiveMode = settings?.archive_mode ?? false
  const committeeStillActive = stage === 'forming' || stage === 'active' || stage === 'final_stretch'
  const selectedHeroAsset = mediaAssets.find(m => m.id === heroMediaId)

  const toggleId = (list: string[], id: string, setter: (v: string[]) => void) => {
    setter(list.includes(id) ? list.filter(x => x !== id) : [...list, id])
  }

  const moveOrder = (idx: number, dir: -1 | 1) => {
    const next = [...sectionOrder]
    const target = idx + dir
    if (target < 0 || target >= next.length) return
    ;[next[idx], next[target]] = [next[target], next[idx]]
    setSectionOrder(next)
  }

  const saveLivingChronicle = async () => {
    const { error } = await updateSettings({
      chronicle_title: heroTitle,
      chronicle_tagline: heroTagline,
      committee_stage: stage,
      section_visibility: vis,
      hero_message: heroMsg,
      hero_image_media_id: heroMediaId || null,
      featured_activity_ids: featuredActivityIds,
      featured_journal_ids: featuredJournalIds,
      featured_album_ids: featuredAlbumIds,
      section_order: sectionOrder,
      show_countdown: showCountdown,
      countdown_label: countdownLabel,
      countdown_target_date: countdownDate || null,
    })
    if (!error) {
      await recordAuditEvent(profile, isDemoMode, 'settings.update', 'site_settings', '1', {
        summary: 'Updated Homepage & Living Chronicle settings',
      })
    }
    setSavedMsg(error ? `Error: ${error}` : 'Homepage & Living Chronicle settings saved.')
    setTimeout(() => setSavedMsg(''), 3500)
  }

  const toggleArchiveMode = async (enable: boolean) => {
    await updateSettings({
      archive_mode: enable,
      archive_mode_activated_at: enable ? new Date().toISOString() : null,
      committee_stage: enable ? 'archived' : stage,
    })
    await recordAuditEvent(profile, isDemoMode, enable ? 'archive_mode.enable' : 'archive_mode.disable', 'site_settings', '1', {
      summary: enable ? 'Activated read-only Archive Mode' : 'Deactivated Archive Mode',
    })
    setConfirmArchive(false)
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl text-[#111D20]">Homepage Editor &amp; Settings</h1>
          <p className="text-[#526266] text-sm mt-1">
            Configure hero copy &amp; photography, featured content, section visibility, ordering, and archive mode.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={() => setShowPreview(v => !v)} className="gap-1.5">
          <Eye size={13} /> {showPreview ? 'Hide Preview' : 'Preview Homepage'}
        </Button>
      </div>

      {savedMsg && (
        <div role="status" className="p-3 bg-emerald-50 border border-emerald-200 rounded-sm text-emerald-800 text-sm">
          {savedMsg}
        </div>
      )}

      {/* Live Preview Panel */}
      {showPreview && (
        <section className="bg-[#042A33] text-white p-6 border border-[#10DFE6]/40 space-y-4">
          <span className="archive-index text-[#10DFE6]">HOMEPAGE HERO PREVIEW</span>
          <div className="grid md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-2">
              <h2 className="font-display text-3xl">{heroTitle}</h2>
              <p className="font-quote italic text-white/85 text-lg">“{heroTagline}”</p>
              <p className="text-xs text-white/65">{heroMsg}</p>
            </div>
            <div className="md:col-span-5 aspect-[4/3] bg-[#004652] overflow-hidden border border-white/15">
              <img
                src={selectedHeroAsset?.signed_url || '/images/01-committee-gathering.jpg'}
                alt="Hero preview"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="archive-index text-white/50 text-[10px]">
            Section Order: {sectionOrder.join(' → ')}
          </p>
        </section>
      )}

      {/* Homepage & Living Chronicle Configuration */}
      <section className="border border-[#DCE3E5] rounded-sm p-6 space-y-6 bg-white">
        <h2 className="font-medium text-[#111D20]">Hero &amp; Living Chronicle Configuration</h2>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">Hero Headline</label>
            <input type="text" value={heroTitle} onChange={e => setHeroTitle(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white" />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">Committee Stage</label>
            <select value={stage} onChange={e => setStage(e.target.value as CommitteeStage)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white">
              {STAGES.map(s => <option key={s} value={s}>{STAGE_LABELS[s]}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">Hero Tagline</label>
            <input type="text" value={heroTagline} onChange={e => setHeroTagline(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">Hero Exhibition Frame Message</label>
            <input type="text" value={heroMsg} onChange={e => setHeroMsg(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#526266] uppercase tracking-wide mb-1.5">Hero Exhibition Image</label>
            <select value={heroMediaId} onChange={e => setHeroMediaId(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2 text-sm bg-white">
              <option value="">Default (/images/01-committee-gathering.jpg)</option>
              {mediaAssets.map(m => <option key={m.id} value={m.id}>{m.file_name} — {m.alt_text}</option>)}
            </select>
          </div>
        </div>

        {/* Featured Content Pickers */}
        <div className="grid md:grid-cols-3 gap-4 pt-2 border-t border-[#DCE3E5]">
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#526266] uppercase tracking-wide">Featured Activities</p>
            <div className="space-y-1 max-h-36 overflow-y-auto border border-[#DCE3E5] p-2">
              {activities.map(a => (
                <label key={a.id} className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={featuredActivityIds.includes(a.id)} onChange={() => toggleId(featuredActivityIds, a.id, setFeaturedActivityIds)} />
                  <span className="truncate">{a.title}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#526266] uppercase tracking-wide">Featured Dispatches</p>
            <div className="space-y-1 max-h-36 overflow-y-auto border border-[#DCE3E5] p-2">
              {journals.map(j => (
                <label key={j.id} className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={featuredJournalIds.includes(j.id)} onChange={() => toggleId(featuredJournalIds, j.id, setFeaturedJournalIds)} />
                  <span className="truncate">{j.title}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium text-[#526266] uppercase tracking-wide">Featured Gallery Rolls</p>
            <div className="space-y-1 max-h-36 overflow-y-auto border border-[#DCE3E5] p-2">
              {albums.map(alb => (
                <label key={alb.id} className="flex items-center gap-2 text-xs">
                  <input type="checkbox" checked={featuredAlbumIds.includes(alb.id)} onChange={() => toggleId(featuredAlbumIds, alb.id, setFeaturedAlbumIds)} />
                  <span className="truncate">{alb.title}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Display Ordering */}
        <div className="pt-2 border-t border-[#DCE3E5] space-y-2">
          <p className="text-xs font-medium text-[#526266] uppercase tracking-wide">Homepage Section Display Order</p>
          <div className="divide-y divide-[#DCE3E5] border border-[#DCE3E5]">
            {sectionOrder.map((sec, idx) => (
              <div key={sec} className="flex items-center justify-between px-4 py-2 text-sm">
                <span className="capitalize font-medium text-[#111D20]">{idx + 1}. {sec}</span>
                <div className="flex gap-1">
                  <button type="button" onClick={() => moveOrder(idx, -1)} disabled={idx === 0} className="p-1 text-[#526266] hover:text-[#006071] disabled:opacity-30" aria-label={`Move ${sec} up`}>
                    <ArrowUp size={14} />
                  </button>
                  <button type="button" onClick={() => moveOrder(idx, 1)} disabled={idx === sectionOrder.length - 1} className="p-1 text-[#526266] hover:text-[#006071] disabled:opacity-30" aria-label={`Move ${sec} down`}>
                    <ArrowDown size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section Visibility Matrix */}
        <div>
          <p className="text-xs font-medium text-[#526266] uppercase tracking-wide mb-2">Section Availability</p>
          <div className="divide-y divide-[#DCE3E5] border border-[#DCE3E5] rounded-sm">
            {SECTIONS.map(({ key, label }) => (
              <div key={key} className="flex items-center justify-between px-4 py-2.5 text-sm">
                <span className="font-medium text-[#111D20]">{label}</span>
                <select
                  value={vis[key]}
                  onChange={e => setVis(prev => ({ ...prev, [key]: e.target.value as SectionAvailability }))}
                  aria-label={`${label} availability`}
                  className="border border-[#DCE3E5] rounded-sm px-2.5 py-1 text-xs bg-white"
                >
                  {AVAIL_OPTIONS.map(o => <option key={o} value={o}>{AVAILABILITY_LABELS[o]}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>

        {/* Countdown Configuration */}
        <div className="space-y-3 pt-2 border-t border-[#DCE3E5]">
          <label className="flex items-center gap-2 text-sm font-medium text-[#111D20] cursor-pointer">
            <input type="checkbox" checked={showCountdown} onChange={e => setShowCountdown(e.target.checked)} className="accent-[#006071]" />
            Show Event Countdown on Dashboard
          </label>
          {showCountdown && (
            <div className="grid sm:grid-cols-2 gap-3 pl-6">
              <div>
                <label className="block text-xs text-[#526266] mb-1">Milestone Label</label>
                <input type="text" value={countdownLabel} onChange={e => setCountdownLabel(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-1.5 text-sm bg-white" />
              </div>
              <div>
                <label className="block text-xs text-[#526266] mb-1">Target Date</label>
                <input type="date" value={countdownDate} onChange={e => setCountdownDate(e.target.value)} className="w-full border border-[#DCE3E5] rounded-sm px-3 py-1.5 text-sm bg-white" />
              </div>
            </div>
          )}
        </div>

        <Button onClick={saveLivingChronicle} size="sm">
          Publish Homepage &amp; Settings
        </Button>
      </section>

      {/* Archive Mode (Super Admin Exclusive) */}
      {isSuperAdmin && (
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
                  <Button variant="danger" size="sm" onClick={() => toggleArchiveMode(true)}>Confirm — Activate Archive Mode</Button>
                  <Button variant="ghost" size="sm" onClick={() => setConfirmArchive(false)}>Cancel</Button>
                </div>
              </div>
            )
          ) : (
            <Button variant="secondary" size="sm" onClick={() => toggleArchiveMode(false)}>Deactivate Archive Mode</Button>
          )}
        </section>
      )}
    </div>
  )
}
