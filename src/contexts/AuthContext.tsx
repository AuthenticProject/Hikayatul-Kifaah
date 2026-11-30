// src/contexts/AuthContext.tsx
// Provides authenticated user, profile, role, and site settings to the whole app.
// Role is ALWAYS read from the database profile, never from JWT claims alone.

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react'
import { type Session, type User } from '@supabase/supabase-js'
import { supabase, IS_SUPABASE_CONFIGURED } from '../lib/supabase'
import type { Profile, SiteSettings, RoleCode } from '../types/database'
import { DEMO_PROFILE, DEMO_SETTINGS } from '../lib/demoData'

interface AuthContextValue {
  session: Session | null
  user: User | null
  profile: Profile | null
  settings: SiteSettings | null
  isLoading: boolean
  isAuthenticated: boolean
  isDemoMode: boolean
  role: RoleCode | null
  isSuperAdmin: boolean
  isAdmin: boolean
  isEditor: boolean
  isContributor: boolean
  isMember: boolean
  canEdit: boolean
  signIn: (email: string, password: string) => Promise<{ error: string | null }>
  signOut: () => Promise<void>
  refreshProfile: () => Promise<void>
  updateSettings: (patch: Partial<SiteSettings>) => Promise<{ error: string | null }>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const isDemoMode = !IS_SUPABASE_CONFIGURED

  const fetchProfile = useCallback(async (userId: string): Promise<Profile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, avatar_media:media_assets(*)')
      .eq('id', userId)
      .single()
    if (error) {
      console.error('[auth] fetchProfile error:', error.message)
      return null
    }
    return data as Profile
  }, [])

  const fetchSettings = useCallback(async (): Promise<SiteSettings | null> => {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single()
    if (error) return null
    return data as SiteSettings
  }, [])

  const refreshProfile = useCallback(async () => {
    if (isDemoMode) return
    if (!user) return
    const p = await fetchProfile(user.id)
    if (p) setProfile(p)
  }, [user, isDemoMode, fetchProfile])

  useEffect(() => {
    if (isDemoMode) {
      // Demo mode: use seeded demo profile so UI is fully explorable
      setProfile(DEMO_PROFILE)
      setSettings(DEMO_SETTINGS)
      setIsLoading(false)
      return
    }

    // Real Supabase: restore session and subscribe to auth changes
    supabase.auth.getSession().then(async ({ data: { session: s } }) => {
      setSession(s)
      setUser(s?.user ?? null)
      if (s?.user) {
        const [p, st] = await Promise.all([fetchProfile(s.user.id), fetchSettings()])
        setProfile(p)
        setSettings(st)
      }
      setIsLoading(false)
    })

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, s) => {
      setSession(s)
      setUser(s?.user ?? null)
      if (s?.user) {
        const [p, st] = await Promise.all([fetchProfile(s.user.id), fetchSettings()])
        setProfile(p)
        setSettings(st)
      } else {
        setProfile(null)
      }
    })

    return () => subscription.unsubscribe()
  }, [isDemoMode, fetchProfile, fetchSettings])

  const signIn = useCallback(async (email: string, password: string) => {
    if (isDemoMode) {
      // Demo login — accept any credentials
      setProfile(DEMO_PROFILE)
      setSettings(DEMO_SETTINGS)
      return { error: null }
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) return { error: error.message }
    return { error: null }
  }, [isDemoMode])

  const signOut = useCallback(async () => {
    if (!isDemoMode) await supabase.auth.signOut()
    setSession(null)
    setUser(null)
    setProfile(null)
  }, [isDemoMode])

  const updateSettings = useCallback(async (patch: Partial<SiteSettings>) => {
    if (isDemoMode) {
      setSettings(prev => prev ? { ...prev, ...patch, updated_at: new Date().toISOString() } : prev)
      return { error: null }
    }
    const { data, error } = await supabase
      .from('site_settings')
      .update({ ...patch, updated_by: user?.id ?? null })
      .eq('id', 1)
      .select('*')
      .single()
    if (error) return { error: error.message }
    setSettings(data as SiteSettings)
    return { error: null }
  }, [isDemoMode, user])

  const role = profile?.role_code ?? null
  const isSuperAdmin = role === 'super_admin'
  const isAdmin = role === 'admin' || isSuperAdmin
  const isEditor = role === 'editor' || isAdmin
  const isContributor = role === 'contributor' || isEditor
  const isMember = !!role
  const canEdit = isEditor

  return (
    <AuthContext.Provider value={{
      session,
      user,
      profile,
      settings,
      isLoading,
      isAuthenticated: !!profile,
      isDemoMode,
      role,
      isSuperAdmin,
      isAdmin,
      isEditor,
      isContributor,
      isMember,
      canEdit,
      signIn,
      signOut,
      refreshProfile,
      updateSettings,
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
