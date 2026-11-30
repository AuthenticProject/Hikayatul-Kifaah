/**
 * SafeMarkdown — renders editorial markdown blocks using pure React elements
 * (zero dangerouslySetInnerHTML) to eliminate XSS vectors.
 */
export function isSafeMediaUrl(url: string): boolean {
  const trimmed = url.trim()
  return trimmed.startsWith('/') || trimmed.startsWith('https://') || trimmed.startsWith('http://')
}

export function SafeMarkdown({ content }: { content: string }) {
  const lines = content.split('\n')

  return (
    <div className="space-y-4 [&>p:first-of-type::first-letter]:font-display [&>p:first-of-type::first-letter]:text-5xl [&>p:first-of-type::first-letter]:float-left [&>p:first-of-type::first-letter]:mr-2.5 [&>p:first-of-type::first-letter]:leading-none [&>p:first-of-type::first-letter]:text-[#C85524]">
      {lines.map((line, i) => {
        const trimmed = line.trim()
        if (!trimmed) return null

        if (trimmed.startsWith('## ')) {
          return (
            <h2 key={i} className="font-display text-3xl text-[#111D20] mt-8 mb-4 border-b border-[#DCE3E5] pb-2">
              {trimmed.slice(3)}
            </h2>
          )
        }

        if (trimmed.startsWith('> [!NOTE]')) {
          return (
            <div key={i} className="p-4 bg-teal-50 border-l-2 border-[#006071] text-xs text-[#006071] my-4">
              {trimmed.replace('> [!NOTE]', '').trim()}
            </div>
          )
        }

        if (trimmed.startsWith('> ')) {
          return (
            <blockquote key={i} className="font-quote text-xl border-l-2 border-[#10DFE6] pl-4 italic text-[#111D20] my-4">
              {trimmed.slice(2)}
            </blockquote>
          )
        }

        const imgMatch = trimmed.match(/^!\[(.*?)\]\((.*?)\)$/)
        if (imgMatch && isSafeMediaUrl(imgMatch[2])) {
          return (
            <figure key={i} className="my-4">
              <img
                src={imgMatch[2]}
                alt={imgMatch[1] || 'Editorial photograph'}
                className="w-full max-h-[520px] object-cover border border-[#DCE3E5]"
                loading="lazy"
                decoding="async"
              />
              {imgMatch[1] && (
                <figcaption className="text-xs text-[#526266] italic mt-1.5">{imgMatch[1]}</figcaption>
              )}
            </figure>
          )
        }

        return (
          <p key={i} className="leading-relaxed">
            {trimmed}
          </p>
        )
      })}
    </div>
  )
}
