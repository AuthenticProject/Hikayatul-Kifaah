// src/test/auth.test.tsx
// Tests AuthContext role helpers using the demo profile.
import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { RequireRole } from '../components/auth/RequireRole'
import * as AuthContextModule from '../contexts/AuthContext'
import type { RoleCode } from '../types/database'

function mockRole(role: RoleCode | null) {
  vi.spyOn(AuthContextModule, 'useAuth').mockReturnValue({
    role,
    isAuthenticated: !!role,
    isSuperAdmin: role === 'super_admin',
    isEditor: role === 'editor' || role === 'super_admin',
    isContributor: ['contributor','editor','super_admin'].includes(role ?? ''),
    isMember: !!role,
    canEdit: role === 'editor' || role === 'super_admin',
    isDemoMode: true,
    isLoading: false,
    session: null,
    user: null,
    profile: null,
    settings: null,
    signIn: vi.fn(),
    signOut: vi.fn(),
    refreshProfile: vi.fn(),
    updateSettings: vi.fn(),
  })
}

describe('RequireRole', () => {
  it('renders children when role matches', () => {
    mockRole('super_admin')
    render(
      <MemoryRouter>
        <RequireRole roles={['super_admin', 'editor']}>
          <span>Protected</span>
        </RequireRole>
      </MemoryRouter>
    )
    expect(screen.getByText('Protected')).toBeInTheDocument()
  })

  it('redirects to /403 when role does not match', () => {
    mockRole('member')
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={
            <RequireRole roles={['super_admin', 'editor']}>
              <span>Admin</span>
            </RequireRole>
          } />
          <Route path="/403" element={<span>Forbidden</span>} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('Forbidden')).toBeInTheDocument()
  })

  it('redirects when role is null (unauthenticated)', () => {
    mockRole(null)
    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Routes>
          <Route path="/admin" element={
            <RequireRole roles={['editor']}>
              <span>Admin</span>
            </RequireRole>
          } />
          <Route path="/403" element={<span>Forbidden</span>} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('Forbidden')).toBeInTheDocument()
  })
})

describe('Role boundary — contributor cannot access admin', () => {
  it('contributor is blocked from super_admin-only route', () => {
    mockRole('contributor')
    render(
      <MemoryRouter initialEntries={['/admin/settings']}>
        <Routes>
          <Route path="/admin/settings" element={
            <RequireRole roles={['super_admin']}>
              <span>Settings</span>
            </RequireRole>
          } />
          <Route path="/403" element={<span>Forbidden</span>} />
        </Routes>
      </MemoryRouter>
    )
    expect(screen.getByText('Forbidden')).toBeInTheDocument()
  })
})
