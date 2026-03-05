import { createBrowserClient } from '@supabase/ssr'

export function createClient() {
    // Configured to use environment variables that would be set in .env.local
    // Fallbacks to mock strings to avoid immediate crashes during UI dev
    return createBrowserClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://mock-project.supabase.co',
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'mock-anon-key'
    )
}
