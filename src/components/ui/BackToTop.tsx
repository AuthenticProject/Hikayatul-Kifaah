import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: reduced ? 'auto' : 'smooth',
    })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={scrollToTop}
      title="Back to top"
      aria-label="Back to top"
      className="fixed bottom-20 md:bottom-6 right-5 z-40 w-11 h-11 flex items-center justify-center bg-[#042A33]/90 text-[#10DFE6] border border-[#10DFE6]/40 shadow-lg backdrop-blur-sm hover:bg-[#006071] hover:text-white hover:border-[#10DFE6] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10DFE6]"
    >
      <ArrowUp size={18} />
    </button>
  )
}
