'use client'

import * as React from 'react'
import { authService } from '../services/auth-service'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card'
import { Loader2 } from 'lucide-react'

export function LoginForm() {
    const [email, setEmail] = React.useState('')
    const [isLoading, setIsLoading] = React.useState(false)
    const [isSent, setIsSent] = React.useState(false)
    const [error, setError] = React.useState<string | null>(null)

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault()
        setIsLoading(true)
        setError(null)

        try {
            const { error } = await authService.signInWithOtp(email)
            if (error) throw error
            setIsSent(true)
        } catch (err: any) {
            setError(err.message || 'Error al enviar el enlace de acceso.')
        } finally {
            setIsLoading(false)
        }
    }

    if (isSent) {
        return (
            <Card className="w-full max-w-md mx-auto">
                <CardHeader>
                    <CardTitle>¡Revisa tu correo!</CardTitle>
                    <CardDescription>
                        Hemos enviado un enlace de acceso a <strong>{email}</strong>.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-sm text-muted-foreground">
                        Haz clic en el enlace del correo para entrar a Baseline de forma segura.
                    </p>
                </CardContent>
                <CardFooter>
                    <Button variant="outline" className="w-full" onClick={() => setIsSent(false)}>
                        Volver a intentar
                    </Button>
                </CardFooter>
            </Card>
        )
    }

    return (
        <Card className="w-full max-w-md mx-auto">
            <CardHeader>
                <CardTitle>Entrar a Baseline</CardTitle>
                <CardDescription>
                    Ingresa tu correo para recibir un enlace de acceso mágico.
                </CardDescription>
            </CardHeader>
            <form onSubmit={onSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            id="email"
                            type="email"
                            placeholder="nombre@ejemplo.com"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            disabled={isLoading}
                        />
                    </div>
                    {error && <p className="text-sm text-destructive">{error}</p>}
                </CardContent>
                <CardFooter>
                    <Button type="submit" className="w-full" disabled={isLoading || !email}>
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Enviar enlace mágico
                    </Button>
                </CardFooter>
            </form>
        </Card>
    )
}
