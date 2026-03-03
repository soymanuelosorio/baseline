'use client'

import * as React from 'react'
import { FinancialScenario, scenarioService } from '../services/scenario-service'
import { Button } from '@/components/ui/button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Edit2, Trash2, CheckCircle2, Plus } from 'lucide-react'
import { ScenarioForm } from './scenario-form'

export function ScenarioList() {
    const [scenarios, setScenarios] = React.useState<FinancialScenario[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [editingScenario, setEditingScenario] = React.useState<FinancialScenario | null>(null)
    const [showNewForm, setShowNewForm] = React.useState(false)

    const fetchScenarios = React.useCallback(async () => {
        setIsLoading(true)
        const { data, error } = await scenarioService.getScenarios()
        if (!error && data) setScenarios(data)
        setIsLoading(false)
    }, [])

    React.useEffect(() => {
        fetchScenarios()
    }, [fetchScenarios])

    async function handleDelete(id: string) {
        if (confirm('¿Estás seguro de que quieres eliminar este escenario?')) {
            const { error } = await scenarioService.deleteScenario(id)
            if (!error) fetchScenarios()
        }
    }

    async function handleToggleActive(id: string) {
        const { error } = await scenarioService.setActiveScenario(id)
        if (!error) fetchScenarios()
    }

    if (showNewForm || editingScenario) {
        return (
            <div className="space-y-4">
                <Button variant="ghost" onClick={() => { setEditingScenario(null); setShowNewForm(false) }}>
                    &larr; Volver a la lista
                </Button>
                <ScenarioForm
                    scenario={editingScenario || undefined}
                    onSuccess={() => {
                        setEditingScenario(null)
                        setShowNewForm(false)
                        fetchScenarios()
                    }}
                />
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Mis Escenarios</h2>
                    <p className="text-muted-foreground">Gestiona tus diferentes realidades financieras.</p>
                </div>
                <Button onClick={() => setShowNewForm(true)}>
                    <Plus className="mr-2 h-4 w-4" /> Nuevo Escenario
                </Button>
            </div>

            {isLoading ? (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="animate-pulse">
                            <div className="h-40 bg-muted rounded-md" />
                        </Card>
                    ))}
                </div>
            ) : scenarios.length === 0 ? (
                <Card className="flex flex-col items-center justify-center p-12 text-center border-dashed">
                    <CardHeader>
                        <CardTitle>No tienes escenarios aún</CardTitle>
                        <CardDescription>
                            Crea tu primer escenario para empezar a comparar ofertas laborales.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button onClick={() => setShowNewForm(true)}>Crear mi primer escenario</Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {scenarios.map((s) => (
                        <Card key={s.id} className={s.is_active ? 'border-primary ring-1 ring-primary' : ''}>
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <CardTitle className="text-lg">{s.name}</CardTitle>
                                    {s.is_active && (
                                        <Badge variant="default" className="bg-primary hover:bg-primary">
                                            Activo
                                        </Badge>
                                    )}
                                </div>
                                <CardDescription>{s.city}</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="text-2xl font-bold">
                                    ${s.total_monthly_expenses.toLocaleString()}
                                    <span className="text-sm font-normal text-muted-foreground ml-1">/mes</span>
                                </div>
                                <div className="flex gap-2">
                                    {!s.is_active && (
                                        <Button variant="outline" size="sm" className="flex-1" onClick={() => handleToggleActive(s.id!)}>
                                            <CheckCircle2 className="mr-2 h-4 w-4" /> Activar
                                        </Button>
                                    )}
                                    <Button variant="ghost" size="icon" onClick={() => setEditingScenario(s)}>
                                        <Edit2 className="h-4 w-4" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDelete(s.id!)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    )
}
