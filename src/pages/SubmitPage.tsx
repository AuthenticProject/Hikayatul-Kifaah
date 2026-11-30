import { useState, type FormEvent } from 'react'
import { AppShell } from '../components/layout/AppShell'
import { EditorialHero } from '../components/editorial/EditorialHero'
import { UploadDropzone, type UploadFile } from '../components/editorial/UploadDropzone'
import { Button } from '../components/ui/Button'
import { useAuth } from '../contexts/AuthContext'
import { formatDate } from '../lib/utils'
import { Navigate } from 'react-router-dom'
import { CheckCircle2, Clock, XCircle, Sparkles, Upload, FileCheck } from 'lucide-react'

interface PastSubmission {
  id: string
  title: string
  category: string
  captured_date: string
  status: 'pending_review' | 'approved' | 'rejected' | 'published'
  reviewer_note?: string
  filesCount: number
}

const DEMO_MY_SUBMISSIONS: PastSubmission[] = [
  {
    id: 'sub-01',
    title: 'Orientation Hall Sound Check & Laughs',
    category: 'behind_the_scenes',
    captured_date: '2026-10-05',
    status: 'published',
    reviewer_note: 'Selected as lead photo in the First Week journal entry.',
    filesCount: 4,
  },
  {
    id: 'sub-02',
    title: 'Media Squad Laptop Huddle',
    category: 'candid',
    captured_date: '2026-10-24',
    status: 'approved',
    reviewer_note: 'Approved for inclusion in the October Candid album.',
    filesCount: 3,
  },
  {
    id: 'sub-03',
    title: 'Community Centre Hall Layout Video',
    category: 'random_moments',
    captured_date: '2026-11-14',
    status: 'pending_review',
    reviewer_note: 'Assigned to editorial reviewer.',
    filesCount: 2,
  },
]

export default function SubmitPage() {
  const { isContributor } = useAuth()
  const [activeTab, setActiveTab] = useState<'upload' | 'history'>('upload')
  const [files, setFiles] = useState<UploadFile[]>([])
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [category, setCategory] = useState('candid')
  const [capturedDate, setCapturedDate] = useState(() => '2026-11-30')
  const [location, setLocation] = useState('')
  const [peopleTags, setPeopleTags] = useState('')
  const [submitted, setSubmitted] = useState(false)

  if (!isContributor) return <Navigate to="/403" replace />

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!title.trim() || files.length === 0) return
    setSubmitted(true)
  }

  const resetForm = () => {
    setSubmitted(false)
    setFiles([])
    setTitle('')
    setDescription('')
    setLocation('')
    setPeopleTags('')
  }

  return (
    <AppShell>
      <EditorialHero
        title="Contributor Submission Center"
        arabicTitle="مركز إيداع المواد التوثيقية"
        badge="KIIFAH · Field Documentation Desk"
        subtitle="Submit candid photographs, behind-the-scenes clips, and field stories directly to the editorial desk."
        archiveIndex="CONTRIBUTOR CENTER"
      />

      <div className="max-w-4xl mx-auto px-6 md:px-12 py-16 space-y-12">
        {/* Navigation Tabs */}
        <div className="flex items-center gap-4 border-b border-[#DCE3E5] pb-4">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2 text-xs archive-index transition-colors flex items-center gap-2 ${
              activeTab === 'upload'
                ? 'bg-[#006071] text-white font-bold'
                : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#006071]'
            }`}
          >
            <Upload size={14} />
            <span>New Submission</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-4 py-2 text-xs archive-index transition-colors flex items-center gap-2 ${
              activeTab === 'history'
                ? 'bg-[#006071] text-white font-bold'
                : 'bg-white border border-[#DCE3E5] text-[#526266] hover:border-[#006071]'
            }`}
          >
            <FileCheck size={14} />
            <span>My Submissions ({DEMO_MY_SUBMISSIONS.length})</span>
          </button>
        </div>

        {activeTab === 'upload' ? (
          submitted ? (
            <div className="bg-white border border-[#DCE3E5] p-12 text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-700 rounded-full flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 size={32} />
              </div>
              <div className="space-y-2">
                <span className="text-[10px] archive-index text-[#006071] font-bold">DISPATCH SECURED</span>
                <h2 className="font-display text-3xl text-[#111D20]">Submission Logged for Review</h2>
                <p className="text-sm text-[#526266] max-w-md mx-auto leading-relaxed">
                  Your media files have been uploaded to the private staging repository. Editors will review the footage, and you can track status under the &ldquo;My Submissions&rdquo; tab.
                </p>
              </div>
              <div className="pt-4 flex justify-center gap-4">
                <Button onClick={resetForm}>Submit Another Moment</Button>
                <Button variant="secondary" onClick={() => setActiveTab('history')}>View Submission Queue</Button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#DCE3E5] p-8 md:p-12 space-y-8">
              <div className="border-b border-[#DCE3E5] pb-4">
                <span className="text-[10px] archive-index text-[#006071] font-bold block mb-1">FIELD METADATA</span>
                <h3 className="font-display text-2xl text-[#111D20]">Moment Details & Media Files</h3>
                <p className="text-xs text-[#526266] mt-1">
                  Accurate capture dates and locations ensure truthful archival indexing in the digital chronicle.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                    TITLE OF MOMENT / GATHERING *
                  </label>
                  <input
                    type="text"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    required
                    placeholder="e.g. Setting up chairs before the first general briefing"
                    className="w-full border border-[#DCE3E5] rounded-none p-3 text-sm bg-white focus:outline-none focus:border-[#006071]"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                      EDITORIAL CATEGORY
                    </label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full border border-[#DCE3E5] rounded-none p-3 text-xs bg-white focus:outline-none focus:border-[#006071]"
                    >
                      <option value="candid">Candid Moments</option>
                      <option value="behind_the_scenes">Behind the Scenes</option>
                      <option value="random_moments">Random Moments</option>
                      <option value="little_stories">Little Stories</option>
                      <option value="kifaah_notes">Kifaah Notes</option>
                      <option value="photo_dumps">Photo Dump</option>
                      <option value="hall_of_moments">Hall of Moments</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                      DATE CAPTURED
                    </label>
                    <input
                      type="date"
                      value={capturedDate}
                      onChange={e => setCapturedDate(e.target.value)}
                      required
                      className="w-full border border-[#DCE3E5] rounded-none p-3 text-xs bg-white focus:outline-none focus:border-[#006071]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                    STORY / CONTEXT NOTE (OPTIONAL)
                  </label>
                  <textarea
                    value={description}
                    onChange={e => setDescription(e.target.value)}
                    rows={3}
                    placeholder="What happened? Who was there? Why did this moment stand out?"
                    className="w-full border border-[#DCE3E5] rounded-none p-3 text-sm bg-white focus:outline-none focus:border-[#006071] resize-none"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                      LOCATION
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={e => setLocation(e.target.value)}
                      placeholder="e.g. Meeting Room 3, Dewan Banquet"
                      className="w-full border border-[#DCE3E5] rounded-none p-3 text-xs bg-white focus:outline-none focus:border-[#006071]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#111D20] archive-index mb-1.5">
                      TAG MEMBERS (COMMA-SEPARATED)
                    </label>
                    <input
                      type="text"
                      value={peopleTags}
                      onChange={e => setPeopleTags(e.target.value)}
                      placeholder="e.g. Ahmad, Ali, Nurul"
                      className="w-full border border-[#DCE3E5] rounded-none p-3 text-xs bg-white focus:outline-none focus:border-[#006071]"
                    />
                  </div>
                </div>

                {/* Upload Dropzone */}
                <div>
                  <label className="block text-xs font-semibold text-[#111D20] archive-index mb-2">
                    SELECT PHOTOGRAPHS / VIDEOS *
                  </label>
                  <UploadDropzone
                    files={files}
                    onChange={setFiles}
                    onRemove={id => setFiles(prev => prev.filter(f => f.id !== id))}
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-[#DCE3E5] flex items-center justify-between">
                <span className="text-xs text-[#526266] italic">
                  Uploads are private and held in quarantine until approved.
                </span>
                <Button type="submit" size="lg" disabled={!title.trim() || files.length === 0}>
                  Transmit Submission
                </Button>
              </div>
            </form>
          )
        ) : (
          /* Submissions Queue History */
          <div className="space-y-6">
            <div className="border-b border-[#DCE3E5] pb-3">
              <span className="archive-index text-[#006071] font-bold">MY SUBMISSION TRACKER</span>
              <h3 className="font-display text-2xl text-[#111D20] mt-1">Review Status of Your Dispatches</h3>
            </div>

            <div className="space-y-4">
              {DEMO_MY_SUBMISSIONS.map(sub => {
                const isPublished = sub.status === 'published'
                const isApproved = sub.status === 'approved'
                const isPending = sub.status === 'pending_review'
                const isRejected = sub.status === 'rejected'

                return (
                  <div key={sub.id} className="bg-white border border-[#DCE3E5] p-6 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCE3E5] pb-3">
                      <div>
                        <span className="text-[10px] archive-index text-[#526266]">{sub.id.toUpperCase()} · CAPTURED {formatDate(sub.captured_date)}</span>
                        <h4 className="font-display text-xl text-[#111D20] mt-0.5">{sub.title}</h4>
                      </div>
                      <span className={`text-[10px] archive-index px-2.5 py-1 border font-bold flex items-center gap-1.5 ${
                        isPublished ? 'bg-emerald-50 text-emerald-800 border-emerald-200' :
                        isApproved ? 'bg-teal-50 text-[#006071] border-[#006071]/30' :
                        isPending ? 'bg-amber-50 text-amber-800 border-amber-200' :
                        'bg-red-50 text-red-800 border-red-200'
                      }`}>
                        {isPublished && <Sparkles size={12} />}
                        {isApproved && <CheckCircle2 size={12} />}
                        {isPending && <Clock size={12} />}
                        {isRejected && <XCircle size={12} />}
                        {sub.status.replace('_', ' ').toUpperCase()}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#526266]">
                      <span>Category: <strong>{sub.category.replace(/_/g, ' ')}</strong></span>
                      <span>Files attached: <strong>{sub.filesCount}</strong></span>
                    </div>

                    {sub.reviewer_note && (
                      <div className="p-3 bg-[#F8F8F8] border-l-2 border-[#006071] text-xs text-[#526266]">
                        <span className="font-bold text-[#111D20] block">Reviewer Feedback:</span>
                        {sub.reviewer_note}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  )
}
