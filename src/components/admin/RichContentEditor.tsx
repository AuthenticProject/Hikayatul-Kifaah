import { useRef, useState } from 'react'
import { Bold, Italic, Heading2, Quote, Image, Link2, Eye, Edit3 } from 'lucide-react'

interface Props {
  value: string
  onChange: (next: string) => void
  saveStatus?: 'idle' | 'saving' | 'saved'
}

export function RichContentEditor({ value, onChange, saveStatus = 'idle' }: Props) {
  const [mode, setMode] = useState<'write' | 'preview'>('write')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertSnippet = (before: string, after = '', placeholder = '') => {
    const el = textareaRef.current
    if (!el) {
      onChange(`${value}\n${before}${placeholder}${after}`)
      return
    }
    const start = el.selectionStart
    const end = el.selectionEnd
    const selected = value.slice(start, end) || placeholder
    const next = value.slice(0, start) + before + selected + after + value.slice(end)
    onChange(next)
    requestAnimationFrame(() => {
      el.focus()
      el.setSelectionRange(start + before.length, start + before.length + selected.length)
    })
  }

  const insertImage = () => {
    const url = window.prompt('Image URL (e.g. /images/01-committee-gathering.jpg):', '/images/')
    if (!url) return
    const caption = window.prompt('Image caption (optional):', '') || ''
    const md = caption
      ? `\n![${caption}](${url})\n*${caption}*\n`
      : `\n![Documentary photograph](${url})\n`
    insertSnippet(md)
  }

  const insertLink = () => {
    const url = window.prompt('Link URL:', 'https://')
    if (!url) return
    insertSnippet('[', `](${url})`, 'link text')
  }

  return (
    <div className="border border-[#DCE3E5] bg-white">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[#DCE3E5] bg-[#F8F8F8]">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => insertSnippet('\n## ', '', 'Section Heading')}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Heading"
          >
            <Heading2 size={15} />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('**', '**', 'bold text')}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Bold"
          >
            <Bold size={15} />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('*', '*', 'italic text')}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Italic"
          >
            <Italic size={15} />
          </button>
          <button
            type="button"
            onClick={() => insertSnippet('\n> ', '', 'Editorial pull quote')}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Blockquote"
          >
            <Quote size={15} />
          </button>
          <button
            type="button"
            onClick={insertImage}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Insert Image & Caption"
          >
            <Image size={15} />
          </button>
          <button
            type="button"
            onClick={insertLink}
            className="p-1.5 text-[#526266] hover:text-[#006071] hover:bg-white rounded-sm"
            title="Insert Link"
          >
            <Link2 size={15} />
          </button>
        </div>

        <div className="flex items-center gap-3">
          {saveStatus !== 'idle' && (
            <span className="text-[11px] font-mono text-[#526266]">
              {saveStatus === 'saving' ? 'Saving draft…' : 'Draft saved'}
            </span>
          )}
          <div className="flex border border-[#DCE3E5] bg-white">
            <button
              type="button"
              onClick={() => setMode('write')}
              className={`px-2.5 py-1 text-xs inline-flex items-center gap-1 ${
                mode === 'write' ? 'bg-[#006071] text-white' : 'text-[#526266]'
              }`}
            >
              <Edit3 size={12} /> Write
            </button>
            <button
              type="button"
              onClick={() => setMode('preview')}
              className={`px-2.5 py-1 text-xs inline-flex items-center gap-1 ${
                mode === 'preview' ? 'bg-[#006071] text-white' : 'text-[#526266]'
              }`}
            >
              <Eye size={12} /> Preview
            </button>
          </div>
        </div>
      </div>

      {/* Body */}
      {mode === 'write' ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={e => onChange(e.target.value)}
          rows={10}
          placeholder="Write the story, field notes, or activity documentation…"
          className="w-full p-4 text-sm text-[#111D20] leading-relaxed focus:outline-none resize-y font-sans"
        />
      ) : (
        <div className="p-5 min-h-[240px] space-y-3 text-sm text-[#526266] leading-relaxed">
          {value.trim() ? (
            value.split('\n').map((line, i) => {
              if (line.startsWith('## ')) {
                return (
                  <h3 key={i} className="font-display text-2xl text-[#111D20] pt-2 border-b border-[#DCE3E5] pb-1">
                    {line.replace('## ', '')}
                  </h3>
                )
              }
              if (line.startsWith('> ')) {
                return (
                  <blockquote key={i} className="font-quote text-lg italic text-[#111D20] border-l-2 border-[#F78C28] pl-4">
                    {line.replace('> ', '')}
                  </blockquote>
                )
              }
              const imgMatch = line.match(/^!\[(.*?)\]\((.*?)\)$/)
              if (imgMatch) {
                return (
                  <img
                    key={i}
                    src={imgMatch[2]}
                    alt={imgMatch[1]}
                    className="max-h-64 object-cover border border-[#DCE3E5]"
                  />
                )
              }
              if (!line.trim()) return null
              return <p key={i}>{line}</p>
            })
          ) : (
            <p className="italic text-[#526266]/60">Nothing to preview yet.</p>
          )}
        </div>
      )}
    </div>
  )
}
