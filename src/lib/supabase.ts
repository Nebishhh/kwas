import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

/** null when env vars are missing: the app stays playable, login shows as unavailable. */
export const supabase = url && key ? createClient(url, key) : null
export const supabaseEnabled = supabase !== null
