import { supabase } from '@/lib/supabase-client'

export const authService = {
    async signInWithOtp(email: string) {
        const { data, error } = await supabase.auth.signInWithOtp({
            email,
            options: {
                emailRedirectTo: `${typeof window !== 'undefined' ? window.location.origin : ''}/auth/callback`,
            },
        })
        return { data, error }
    },

    async signOut() {
        const { error } = await supabase.auth.signOut()
        return { error }
    },

    async getSession() {
        const { data: { session } } = await supabase.auth.getSession()
        return session
    },

    async getUser() {
        const { data: { user } } = await supabase.auth.getUser()
        return user
    },
}
