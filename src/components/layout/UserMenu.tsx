import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import { LogOut, User, Settings } from 'lucide-react'

export function UserMenu() {
  const { profile, signOut, isSuperAdmin } = useAuth()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="relative shrink-0" ref={ref}>
      <button
        onClick={() => setOpen(v => !v)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[#DCE3E5] hover:border-[#006071]/30 transition-colors"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <span className="w-6 h-6 rounded-full bg-[#006071] flex items-center justify-center text-white text-xs font-semibold">
          {profile?.full_name?.[0]?.toUpperCase() ?? 'U'}
        </span>
        <span className="text-sm text-[#111D20] max-w-28 truncate">{profile?.full_name}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-1 w-52 rounded-sm border border-[#DCE3E5] bg-[#F8F8F8] shadow-lg z-50 py-1">
          <div className="px-3 py-2 border-b border-[#DCE3E5]">
            <p className="text-xs font-medium text-[#111D20] truncate">{profile?.full_name}</p>
            <p className="text-[10px] text-[#526266] truncate">{profile?.email}</p>
            <p className="text-[10px] text-[#006071] uppercase tracking-wider mt-0.5">{profile?.role_code?.replace('_', ' ')}</p>
          </div>
          <button
            onClick={() => { setOpen(false) }}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20] transition-colors"
          >
            <User size={14} /> Profile
          </button>
          {isSuperAdmin && (
            <button
              onClick={() => { navigate('/admin/settings'); setOpen(false) }}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[#526266] hover:bg-[#DCE3E5]/60 hover:text-[#111D20] transition-colors"
            >
              <Settings size={14} /> Settings
            </button>
          )}
          <div className="border-t border-[#DCE3E5] mt-1">
            <button
              onClick={handleSignOut}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
