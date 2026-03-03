import { supabase } from '@/lib/supabase-client'

export interface FinancialScenario {
    id?: string
    user_id?: string
    name: string
    city: string
    housing: number
    daily_life: number
    commitments: number
    others: number
    total_monthly_expenses: number
    is_active: boolean
    created_at?: string
    updated_at?: string
}

export const scenarioService = {
    async getScenarios() {
        const { data, error } = await supabase
            .from('financial_scenarios')
            .select('*')
            .order('created_at', { ascending: false })
        return { data, error }
    },

    async getActiveScenario() {
        const { data, error } = await supabase
            .from('financial_scenarios')
            .select('*')
            .eq('is_active', true)
            .maybeSingle()
        return { data, error }
    },

    async createScenario(scenario: Omit<FinancialScenario, 'id'>) {
        // If this scenario is active, we need to deactivate others first
        if (scenario.is_active) {
            const { error: deactivateError } = await this.deactivateAllScenarios()
            if (deactivateError) return { error: deactivateError }
        }

        const { data, error } = await supabase
            .from('financial_scenarios')
            .insert([scenario])
            .select()
            .single()
        return { data, error }
    },

    async updateScenario(id: string, scenario: Partial<FinancialScenario>) {
        if (scenario.is_active) {
            const { error: deactivateError } = await this.deactivateAllScenarios()
            if (deactivateError) return { error: deactivateError }
        }

        const { data, error } = await supabase
            .from('financial_scenarios')
            .update(scenario)
            .eq('id', id)
            .select()
            .single()
        return { data, error }
    },

    async deleteScenario(id: string) {
        const { error } = await supabase
            .from('financial_scenarios')
            .delete()
            .eq('id', id)
        return { error }
    },

    async deactivateAllScenarios() {
        const { data: { user } } = await supabase.auth.getUser()
        if (!user) return { error: new Error('User not authenticated') }

        const { error } = await supabase
            .from('financial_scenarios')
            .update({ is_active: false })
            .eq('user_id', user.id)
        return { error }
    },

    async setActiveScenario(id: string) {
        const { error: deactivateError } = await this.deactivateAllScenarios()
        if (deactivateError) return { error: deactivateError }

        const { data, error } = await supabase
            .from('financial_scenarios')
            .update({ is_active: true })
            .eq('id', id)
            .select()
            .single()
        return { data, error }
    }
}
