import { useState, type FormEvent } from 'react'
import { useNavigate, Navigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/Button'
import { Eye, EyeOff } from 'lucide-react'

export default function LoginPage() {
  const { signIn, isAuthenticated, isLoading, isDemoMode } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (!isLoading && isAuthenticated) return <Navigate to="/dashboard" replace />

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) { setError('Please enter your email and password.'); return }
    setSubmitting(true)
    const { error: err } = await signIn(email.trim(), password)
    setSubmitting(false)
    if (err) setError(err)
    else navigate('/dashboard')
  }

  return (
    <main className="min-h-screen flex" aria-label="Sign in">
      {/* Left editorial panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 bg-[#006071] p-14 text-white relative overflow-hidden">
        {/* Subtle authentic texture */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15 mix-blend-overlay pointer-events-none"
          style={{ backgroundImage: `url('/branding/backgrounds/bg1.png')` }}
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-8">
            <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-14 w-auto object-contain drop-shadow" />
            <img src="/branding/khot-lajnah1.png" alt="KIIFAH Support Logo" className="h-9 w-auto invert opacity-90" />
            <img src="/branding/kifaah-text.png" alt="Kifaah Text Effect" className="h-7 w-auto object-contain opacity-80" />
          </div>
          <p className="font-arabic text-[#10DFE6]/90 text-3xl mb-3 text-right">حِكَايَةُ كِفَاحٍ</p>
          <h1 className="font-display text-5xl sm:text-6xl leading-[0.95] tracking-tight">Hikayatul<br />Kifaah</h1>
          <blockquote className="font-quote text-2xl text-white/90 mt-5 italic max-w-sm border-l-2 border-[#10DFE6] pl-4">
            “Every struggle has a story worth remembering.”
          </blockquote>
          <p className="text-white/60 mt-3 text-sm leading-relaxed max-w-sm">
            Living digital chronicle of the KIIFAH committee.
          </p>
        </div>
        <div className="space-y-1 text-white/40 text-xs relative z-10">
          <div className="editorial-rule mb-4" />
          <p className="archive-index">KIIFAH COMMITTEE · 2026–2027</p>
          <p>Private. Authenticated. Living memory.</p>
        </div>
      </div>

      {/* Right login panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-[#F8F8F8]">
        <div className="w-full max-w-sm">
          {/* Mobile logo */}
          <div className="lg:hidden mb-10 text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <img src="/branding/kifah-fix-bwangett.png" alt="KIIFAH Main Logo" className="h-12 w-auto object-contain" />
              <img src="/branding/khot-lajnah1.png" alt="KIIFAH Support Logo" className="h-8 w-auto object-contain" />
            </div>
            <h1 className="font-display text-3xl text-[#006071]">Hikayatul Kifaah</h1>
            <p className="font-quote text-lg text-[#526266] italic">“Every struggle has a story worth remembering.”</p>
          </div>

          <h2 className="font-display text-2xl text-[#111D20] mb-1">Sign In</h2>
          <p className="text-[#526266] text-sm mb-8">Use your provisioned committee credentials.</p>

          {isDemoMode && (
            <div className="mb-6 p-3 rounded-sm border border-amber-200 bg-amber-50 text-amber-800 text-xs">
              <strong>Demo Mode:</strong> Supabase not configured. Any email/password will sign you in with a demo Super Admin account.
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-xs font-medium text-[#526266] mb-1 tracking-wide uppercase">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                autoComplete="email"
                required
                className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2.5 text-sm bg-white focus:outline-none focus:border-[#006071] focus:ring-1 focus:ring-[#006071]/30 transition-colors"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="password" className="block text-xs font-medium text-[#526266] mb-1 tracking-wide uppercase">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete="current-password"
                  required
                  className="w-full border border-[#DCE3E5] rounded-sm px-3 py-2.5 pr-10 text-sm bg-white focus:outline-none focus:border-[#006071] focus:ring-1 focus:ring-[#006071]/30 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#526266] hover:text-[#111D20]"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-red-600 text-sm py-2 px-3 bg-red-50 rounded-sm border border-red-200">
                {error}
              </p>
            )}

            <Button type="submit" size="lg" className="w-full" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign In'}
            </Button>
          </form>

          <p className="text-xs text-[#526266]/60 mt-8 text-center">
            Account provisioning is managed by the Super Admin.<br />
            Contact your committee administrator for access.
          </p>
        </div>
      </div>
    </main>
  )
}
