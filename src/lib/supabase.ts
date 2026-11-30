// src/lib/supabase.ts (corrected - no async/await in Promise constructor body)

import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Hikayatul Kifaah] Supabase env vars missing. ' +
    'Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env file. ' +
    'The app will run in demo/offline mode.',
  )
}

export const supabase = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseAnonKey ?? 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  },
)

export const IS_SUPABASE_CONFIGURED = Boolean(supabaseUrl && supabaseAnonKey)

/** Generate a short-lived signed URL for a private storage object (default 60 min). */
export async function getSignedUrl(
  bucket: string,
  path: string,
  expiresInSeconds = 3600,
): Promise<string | null> {
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, expiresInSeconds)
  if (error) {
    console.error('[storage] signed URL error', error.message)
    return null
  }
  return data.signedUrl
}

/** Upload a file to a private bucket; returns the stored path on success. */
export async function uploadFile(
  bucket: string,
  path: string,
  file: File,
  onProgress?: (pct: number) => void,
): Promise<string> {
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(path, file, { upsert: false })
  if (error) throw error
  if (onProgress) onProgress(100)
  return data.path
}

/** Generate a safe unique storage path for uploads. */
export function storagePath(userId: string, _bucket: string, fileName: string): string {
  const ext = fileName.split('.').pop() ?? 'bin'
  const uid = crypto.randomUUID()
  return `${userId}/${uid}.${ext}`
}
