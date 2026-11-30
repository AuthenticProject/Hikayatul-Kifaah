import { Link } from 'react-router-dom'
import { AppShell } from '../components/layout/AppShell'

export default function NotFoundPage() {
  return (
    <AppShell>
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <p className="font-display text-8xl text-[#DCE3E5]">404</p>
        <h1 className="font-display text-3xl text-[#111D20] mt-2">Page Not Found</h1>
        <p className="text-[#526266] mt-3 max-w-sm">The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/dashboard" className="mt-8 inline-flex items-center gap-2 text-sm text-[#006071] border border-[#006071]/30 px-5 py-2 rounded-sm hover:bg-[#006071]/5 transition-colors">
          Return to Dashboard
        </Link>
      </div>
    </AppShell>
  )
}
