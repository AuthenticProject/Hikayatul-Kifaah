import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { MapleLeafMotif } from '../components/editorial/MapleLeafMotif'
import {
  useActivities,
  useJournalEntries,
  useMemoryWall,
  usePeopleDirectory,
  useTimelineEvents,
} from '../lib/useChronicleData'
import { Award, CheckCircle2, Clock, Compass, Flame, Layers, Sparkles, Trophy, Users, X } from 'lucide-react'

interface AchievementItem {
  id: string
  code: string
  title: string
  arabic: string
  tier: 'Foundational' | 'Milestone' | 'Collective' | 'Legendary'
  unlocked: boolean
  progress: number
  target: number
  summary: string
  story: string
  image: string
  linkTo?: string
  linkLabel?: string
}

const TIER_STYLES: Record<AchievementItem['tier'], string> = {
  Foundational: 'border-[#10DFE6]/40 text-[#10DFE6] bg-[#10DFE6]/10',
  Milestone: 'border-[#F78C28]/40 text-[#F78C28] bg-[#F78C28]/10',
  Collective: 'border-[#006071]/40 text-[#006071] bg-[#006071]/10',
  Legendary: 'border-[#D9681E]/50 text-[#D9681E] bg-[#D9681E]/10',
}

function ArtifactEmblem({ tier, unlocked }: { tier: AchievementItem['tier']; unlocked: boolean }) {
  const stroke = unlocked ? (tier === 'Milestone' || tier === 'Legendary' ? '#F78C28' : '#10DFE6') : '#526266'
  return (
    <svg width="34" height="34" viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
      <polygon points="18,2 33,11 33,25 18,34 3,25 3,11" stroke={stroke} strokeWidth="1.4" fill="rgba(4,42,51,0.75)" />
      {tier === 'Legendary' ? (
        <polygon points="18,7 25,18 18,29 11,18" stroke={stroke} strokeWidth="1.2" fill={unlocked ? 'rgba(247,140,40,0.22)' : 'none'} />
      ) : tier === 'Collective' ? (
        <circle cx="18" cy="18" r="6" stroke={stroke} strokeWidth="1.2" fill={unlocked ? 'rgba(16,223,230,0.18)' : 'none'} />
      ) : (
        <rect x="12" y="12" width="12" height="12" transform="rotate(45 18 18)" stroke={stroke} strokeWidth="1.2" />
      )}
    </svg>
  )
}

export default function AchievementsPage() {
  const { members, divisions } = usePeopleDirectory()
  const { data: activities } = useActivities(false)
  const { data: journals } = useJournalEntries(false)
  const { data: timeline } = useTimelineEvents(false)
  const { entries: memories } = useMemoryWall(false)

  const [filter, setFilter] = useState<'all' | 'unlocked' | 'in_progress'>('all')
  const [selected, setSelected] = useState<AchievementItem | null>(null)

  const achievements: AchievementItem[] = useMemo(() => {
    const actCount = activities.length
    const jrnCount = journals.length
    const memCount = members.length
    const divCount = divisions.length
    const tlCount = timeline.length
    const wallCount = memories.length

    return [
      {
        id: 'ach-01',
        code: 'ACH · 01',
        title: 'First Assembly',
        arabic: 'الاجتماع الأول',
        tier: 'Foundational',
        unlocked: tlCount >= 1,
        progress: Math.min(tlCount, 1),
        target: 1,
        summary: 'Convened the inaugural committee gathering and sealed the four-month mandate.',
        story: 'Every journey begins with a room full of people deciding to show up. The first assembly turned scattered ideas into a shared mission.',
        image: '/images/03-documentary-meeting.jpg',
        linkTo: '/journey',
        linkLabel: 'Inspect Journey Map',
      },
      {
        id: 'ach-02',
        code: 'ACH · 02',
        title: 'Full Cadre Formed',
        arabic: 'تكوين الفريق',
        tier: 'Collective',
        unlocked: memCount >= 6 && divCount >= 3,
        progress: Math.min(memCount, 6),
        target: 6,
        summary: `United ${memCount} committee members across ${divCount} operational divisions.`,
        story: 'Different backgrounds, distinct responsibilities — united under one emblem and one rhythm of service.',
        image: '/images/01-committee-gathering.jpg',
        linkTo: '/people',
        linkLabel: 'Meet the Team',
      },
      {
        id: 'ach-03',
        code: 'ACH · 03',
        title: 'Behind the Curtain',
        arabic: 'خلف الكواليس',
        tier: 'Milestone',
        unlocked: jrnCount >= 3,
        progress: Math.min(jrnCount, 3),
        target: 3,
        summary: 'Documented candid late-night preparations, drafts, and unseen effort in the Living Journal.',
        story: 'The real story happens hours before the doors open — taping cables, rehearsing cues, and laughing through exhaustion.',
        image: '/images/04-bts-preparation.jpg',
        linkTo: '/journal',
        linkLabel: 'Open Field Journal',
      },
      {
        id: 'ach-04',
        code: 'ACH · 04',
        title: 'Stage & Presence',
        arabic: 'الإنجاز الميداني',
        tier: 'Milestone',
        unlocked: actCount >= 2,
        progress: Math.min(actCount, 2),
        target: 2,
        summary: `Executed ${actCount} documented programmes and committee activities.`,
        story: 'From empty halls to full rooms — turning months of planning into living experiences for the community.',
        image: '/images/09-stage-preparation.jpg',
        linkTo: '/archive',
        linkLabel: 'View Photo Archive',
      },
      {
        id: 'ach-05',
        code: 'ACH · 05',
        title: 'Voices of the Wall',
        arabic: 'صدى الذكريات',
        tier: 'Collective',
        unlocked: wallCount >= 2,
        progress: Math.min(wallCount, 2),
        target: 2,
        summary: 'Collected personal reflections and shared memories on the Community Memory Wall.',
        story: 'A chronicle belongs to everyone who lived it. Each note preserves a voice that time would otherwise soften.',
        image: '/images/06-candid-laughter.jpg',
        linkTo: '/community',
        linkLabel: 'Visit Memory Wall',
      },
      {
        id: 'ach-06',
        code: 'ACH · 06',
        title: 'The Final Seal',
        arabic: 'الختام والإرث',
        tier: 'Legendary',
        unlocked: false,
        progress: 3,
        target: 4,
        summary: 'Complete the four-month mandate and unlock the Digital Yearbook & Final Legacy.',
        story: 'Reserved for the closing day of the committee — when the final group photograph is taken and the archive transitions into permanence.',
        image: '/images/02-team-working.jpg',
        linkTo: '/legacy',
        linkLabel: 'Preview Legacy Chapter',
      },
    ]
  }, [activities.length, divisions.length, journals.length, members.length, memories.length, timeline.length])

  const unlockedCount = achievements.filter(a => a.unlocked).length
  const pct = Math.round((unlockedCount / achievements.length) * 100)

  const filtered = achievements.filter(a => {
    if (filter === 'unlocked') return a.unlocked
    if (filter === 'in_progress') return !a.unlocked
    return true
  })

  return (
    <AppShell>
      <EditorialHero
        title="Achievements"
        arabicTitle="الإنجازات والأوسمة"
        badge="KIIFAH · Collectible Milestones"
        archiveIndex="05 — ACHIEVEMENTS"
        subtitle="Missions completed, collective milestones, and defining moments earned across our four-month journey."
        accentColor="#F78C28"
      />

      <div className="bg-[#042A33] text-white min-h-[65vh] relative overflow-hidden">
        <div className="grain-overlay" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 space-y-10 relative z-10">
          {/* Progress Overview Banner */}
          <div className="bg-[#004652]/60 border border-[#10DFE6]/25 p-6 md:p-8 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 bg-[#10DFE6]/15 border border-[#10DFE6]/40 flex items-center justify-center text-[#10DFE6]">
                  <Trophy size={20} />
                </div>
                <div>
                  <span className="archive-index text-[#10DFE6] block">COLLECTIVE PROGRESS</span>
                  <h2 className="font-display text-2xl md:text-3xl text-white">
                    {unlockedCount} of {achievements.length} Milestones Unlocked
                  </h2>
                </div>
              </div>
              <span className="font-mono text-2xl text-[#F78C28] font-bold">{pct}%</span>
            </div>

            <div className="h-2.5 bg-white/10 overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="h-full bg-gradient-to-r from-[#10DFE6] via-[#F78C28] to-[#D9681E]"
              />
            </div>

            {/* Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex gap-2">
                {([
                  { id: 'all', label: `All (${achievements.length})` },
                  { id: 'unlocked', label: `Unlocked (${unlockedCount})` },
                  { id: 'in_progress', label: `In Progress (${achievements.length - unlockedCount})` },
                ] as const).map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-1.5 text-xs archive-index border transition-colors ${
                      filter === tab.id
                        ? 'bg-[#10DFE6] text-[#042A33] border-[#10DFE6] font-bold'
                        : 'border-white/20 text-white/75 hover:border-[#10DFE6]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="font-mono text-[11px] text-white/45 flex items-center gap-1.5">
                <Sparkles size={12} className="text-[#F78C28]" /> Click any badge to inspect its story
              </span>
            </div>
          </div>

          {/* Collectible Achievement Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item, idx) => {
              const barPct = Math.round((item.progress / item.target) * 100)
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className={`group text-left bg-[#004652]/35 border transition-all duration-300 overflow-hidden flex flex-col ${
                    item.unlocked
                      ? 'border-white/15 hover:border-[#10DFE6]'
                      : 'border-dashed border-white/20 opacity-85 hover:opacity-100 hover:border-[#F78C28]'
                  }`}
                >
                  <div className="aspect-[16/9] relative overflow-hidden bg-[#042A33]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                        item.unlocked ? 'opacity-80' : 'opacity-40 grayscale'
                      }`}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-[#042A33]/35 to-transparent" />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span className="archive-index text-white/80 bg-[#042A33]/75 px-2 py-0.5">{item.code}</span>
                      <span className={`text-[10px] uppercase tracking-wider px-2 py-0.5 border ${TIER_STYLES[item.tier]}`}>
                        {item.tier}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2">
                      <div>
                        <p className="font-arabic text-base text-[#10DFE6]" lang="ar">{item.arabic}</p>
                        <h3 className="font-display text-2xl text-white leading-tight">{item.title}</h3>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <ArtifactEmblem tier={item.tier} unlocked={item.unlocked} />
                        {item.unlocked ? (
                          <CheckCircle2 size={18} className="text-[#10DFE6]" />
                        ) : (
                          <Clock size={18} className="text-[#F78C28]" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-white/70 leading-relaxed">{item.summary}</p>
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-white/50">
                        <span>{item.unlocked ? 'UNLOCKED' : 'IN PROGRESS'}</span>
                        <span>{item.progress} / {item.target}</span>
                      </div>
                      <div className="h-1 bg-white/10 overflow-hidden">
                        <div
                          className={`h-full ${item.unlocked ? 'bg-[#10DFE6]' : 'bg-[#F78C28]'}`}
                          style={{ width: `${barPct}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Bottom quick links */}
          <div className="border-t border-white/15 pt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-white/60">
              <MapleLeafMotif variant="single" size="xs" opacity={0.75} />
              <span>Achievements update automatically as the committee documents more chapters.</span>
            </div>
            <div className="flex gap-3">
              <Link to="/journey" className="px-4 py-2 border border-white/20 hover:border-[#10DFE6] text-xs archive-index inline-flex items-center gap-1.5">
                <Compass size={13} /> Journey Map
              </Link>
              <Link to="/legacy" className="px-4 py-2 bg-[#F78C28] hover:bg-[#D9681E] text-white text-xs archive-index inline-flex items-center gap-1.5">
                <Award size={13} /> Legacy Chapter
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Achievement Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ach-modal-title"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#042A33] text-white border border-[#10DFE6]/40 max-w-xl w-full overflow-hidden shadow-2xl relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/60 text-white flex items-center justify-center hover:bg-[#006071]"
              aria-label="Close achievement detail"
            >
              <X size={16} />
            </button>

            <div className="aspect-[16/9] relative overflow-hidden">
              <img src={selected.image} alt={selected.title} className="w-full h-full object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#042A33] via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6">
                <span className="archive-index text-[#10DFE6]">{selected.code} · {selected.tier}</span>
                <h3 id="ach-modal-title" className="font-display text-3xl text-white mt-0.5">{selected.title}</h3>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="font-arabic text-xl text-[#10DFE6]" lang="ar">{selected.arabic}</p>
              <p className="text-sm text-white/85 leading-relaxed">{selected.story}</p>
              <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-white/55 flex items-center gap-1.5">
                  {selected.unlocked ? <Flame size={14} className="text-[#10DFE6]" /> : <Layers size={14} className="text-[#F78C28]" />}
                  Progress: {selected.progress} / {selected.target}
                </span>
                {selected.linkTo && (
                  <Link
                    to={selected.linkTo}
                    className="px-4 py-2 bg-[#10DFE6] text-[#042A33] text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors inline-flex items-center gap-1.5"
                  >
                    <Users size={13} /> {selected.linkLabel}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </AppShell>
  )
}
