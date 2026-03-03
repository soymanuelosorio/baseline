'use client'

import * as React from 'react'
import { FinancialScenario, scenarioService } from '../services/scenario-service'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'
import { supabase } from '@/lib/supabase-client'

interface ScenarioFormProps {
    scenario?: FinancialScenario
    onSuccess?: () => void
}

export function ScenarioForm({ scenario, onSuccess }: ScenarioFormProps) {
    const [isLoading, setIsLoading] = React.useState(false)
    const [formData, setFormData] = React.useState<Partial<FinancialScenario>>(
        scenario || {
            name: '',
            city: '',
            housing: 0,
            daily_life: 0,
            commitments: 0,
            others: 0,
            is_active: false,
        }
    )

    const totalExpenses =
        (Number(formData.housing) || 0) +
        (Number(formData.daily_life) || 0) +
        (Number(formData.commitments) || 0) +
        (Number(formData.others) || 0)

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setIsLoading(true)

        try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) throw new Error('No hay sesión activa')

            const dataToSave = {
                ...formData,
                user_id: user.id,
                total_monthly_expenses: totalExpenses,
            } as FinancialScenario

            if (scenario?.id) {
                const { error } = await scenarioService.updateScenario(scenario.id, dataToSave)
                if (error) throw error
            } else {
                const { error } = await scenarioService.createScenario(dataToSave)
                if (error) throw error
            }

            if (onSuccess) onSuccess()
        } catch (err: any) {
            alert(err.message || 'Error al guardar el escenario')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle>{scenario ? 'Editar Escenario' : 'Nuevo Escenario'}</CardTitle>
                <CardDescription>
                    Define tus gastos mensuales base para este escenario de vida.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit}>
                <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2 col-span-2">
                        <label className="text-sm font-medium">Nombre del Escenario (ej: "Actual Bogotá")</label>
                        <Input
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Ej: Solo en Bogotá"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Ciudad</label>
                        <Input
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            placeholder="Ej: Bogotá"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Vivienda (Arriendo/Hipoteca)</label>
                        <Input
                            type="number"
                            value={formData.housing}
                            onChange={(e) => setFormData({ ...formData, housing: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Vida Diaria (Comida, Servicios, etc.)</label>
                        <Input
                            type="number"
                            value={formData.daily_life}
                            onChange={(e) => setFormData({ ...formData, daily_life: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Compromisos (Deudas, Seguros)</label>
                        <Input
                            type="number"
                            value={formData.commitments}
                            onChange={(e) => setFormData({ ...formData, commitments: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Otros Gastos</label>
                        <Input
                            type="number"
                            value={formData.others}
                            onChange={(e) => setFormData({ ...formData, others: Number(e.target.value) })}
                            required
                        />
                    </div>
                    <div className="col-span-2 pt-4 border-t flex justify-between items-center">
                        <div className="text-lg font-bold">Total Gastos: ${totalExpenses.toLocaleString()}</div>
                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={formData.is_active}
                                onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                            />
                            <span className="text-sm">Marcar como activo</span>
                        </label>
                    </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                    <Button type="submit" disabled={isLoading}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Guardar Escenario
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
