import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { RequireAuth } from './components/auth/RequireAuth'
import { RequireRole } from './components/auth/RequireRole'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'

// Route-level code splitting for secondary and admin pages
const IdentityPage = lazy(() => import('./pages/IdentityPage'))
const IdentitySubPage = lazy(() => import('./pages/IdentitySubPage'))
const PeoplePage = lazy(() => import('./pages/PeoplePage'))
const PersonPage = lazy(() => import('./pages/PersonPage'))
const JourneyPage = lazy(() => import('./pages/JourneyPage'))
const ActivityPage = lazy(() => import('./pages/ActivityPage'))
const JournalPage = lazy(() => import('./pages/JournalPage'))
const JournalEntryPage = lazy(() => import('./pages/JournalEntryPage'))
const ArchivePage = lazy(() => import('./pages/ArchivePage'))
const AlbumPage = lazy(() => import('./pages/AlbumPage'))
const CommunityPage = lazy(() => import('./pages/CommunityPage'))
const LegacyPage = lazy(() => import('./pages/LegacyPage'))
const AchievementsPage = lazy(() => import('./pages/AchievementsPage'))
const SubmitPage = lazy(() => import('./pages/SubmitPage'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'))
const ForbiddenPage = lazy(() => import('./pages/ForbiddenPage'))

const AdminPage = lazy(() => import('./pages/admin/AdminPage'))
const AdminOverview = lazy(() => import('./pages/admin/AdminOverview'))
const AdminContent = lazy(() => import('./pages/admin/AdminContent'))
const AdminSubmissions = lazy(() => import('./pages/admin/AdminSubmissions'))
const AdminMembers = lazy(() => import('./pages/admin/AdminMembers'))
const AdminDivisions = lazy(() => import('./pages/admin/AdminDivisions'))
const AdminMedia = lazy(() => import('./pages/admin/AdminMedia'))
const AdminSettings = lazy(() => import('./pages/admin/AdminSettings'))
const AdminAuditLog = lazy(() => import('./pages/admin/AdminAuditLog'))
const AdminExport = lazy(() => import('./pages/admin/AdminExport'))

function RouteFallback() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center p-8" role="status" aria-label="Loading page">
      <div className="space-y-2 text-center">
        <div className="w-8 h-8 border-2 border-[#006071] border-t-transparent rounded-full animate-spin mx-auto" />
        <p className="archive-index text-[#526266]">Loading chronicle…</p>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/403" element={<ForbiddenPage />} />
            <Route element={<RequireAuth />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/identity" element={<IdentityPage />} />
              <Route path="/identity/:slug" element={<IdentitySubPage />} />
              <Route path="/people" element={<PeoplePage />} />
              <Route path="/people/:id" element={<PersonPage />} />
              <Route path="/journey" element={<JourneyPage />} />
              <Route path="/journey/:slug" element={<ActivityPage />} />
              <Route path="/journal" element={<JournalPage />} />
              <Route path="/journal/:slug" element={<JournalEntryPage />} />
              <Route path="/archive" element={<ArchivePage />} />
              <Route path="/archive/:album" element={<AlbumPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/legacy" element={<LegacyPage />} />
              <Route path="/submit" element={<SubmitPage />} />
              <Route path="/admin" element={<RequireRole roles={['super_admin', 'admin', 'editor']}><AdminPage /></RequireRole>}>
                <Route index element={<AdminOverview />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="submissions" element={<AdminSubmissions />} />
                <Route path="members" element={<AdminMembers />} />
                <Route path="divisions" element={<AdminDivisions />} />
                <Route path="media" element={<AdminMedia />} />
                <Route path="audit-log" element={<AdminAuditLog />} />
                <Route path="export" element={<RequireRole roles={['super_admin', 'admin']}><AdminExport /></RequireRole>} />
                <Route path="settings" element={<RequireRole roles={['super_admin', 'admin']}><AdminSettings /></RequireRole>} />
              </Route>
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  )
}
