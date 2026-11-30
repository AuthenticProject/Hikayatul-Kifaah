import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './contexts/AuthContext'
import { RequireAuth } from './components/auth/RequireAuth'
import { RequireRole } from './components/auth/RequireRole'
import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import IdentityPage from './pages/IdentityPage'
import IdentitySubPage from './pages/IdentitySubPage'
import PeoplePage from './pages/PeoplePage'
import PersonPage from './pages/PersonPage'
import JourneyPage from './pages/JourneyPage'
import ActivityPage from './pages/ActivityPage'
import JournalPage from './pages/JournalPage'
import JournalEntryPage from './pages/JournalEntryPage'
import ArchivePage from './pages/ArchivePage'
import AlbumPage from './pages/AlbumPage'
import CommunityPage from './pages/CommunityPage'
import LegacyPage from './pages/LegacyPage'
import AdminPage from './pages/admin/AdminPage'
import AdminOverview from './pages/admin/AdminOverview'
import AdminContent from './pages/admin/AdminContent'
import AdminSubmissions from './pages/admin/AdminSubmissions'
import AdminMembers from './pages/admin/AdminMembers'
import AdminDivisions from './pages/admin/AdminDivisions'
import AdminMedia from './pages/admin/AdminMedia'
import AdminSettings from './pages/admin/AdminSettings'
import AdminAuditLog from './pages/admin/AdminAuditLog'
import SubmitPage from './pages/SubmitPage'
import NotFoundPage from './pages/NotFoundPage'
import ForbiddenPage from './pages/ForbiddenPage'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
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
              <Route path="settings" element={<RequireRole roles={['super_admin', 'admin']}><AdminSettings /></RequireRole>} />
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
