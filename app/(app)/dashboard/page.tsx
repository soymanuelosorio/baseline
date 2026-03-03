import { ScenarioList } from '@/features/scenarios/components/scenario-list'
import { authService } from '@/features/auth/services/auth-service'
import { Button } from '@/components/ui/button'
import { LogOut, User } from 'lucide-react'
import Link from 'next/link'

export default async function DashboardPage() {
    const user = await authService.getUser()

    return (
        <div className="flex min-h-screen flex-col">
            <header className="sticky top-0 z-40 border-b bg-background">
                <div className="container flex h-16 items-center justify-between py-4">
                    <div className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <Link href="/" className="hover:opacity-80 transition-opacity">
                            Baseline<span className="text-primary">.</span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                            <User className="h-4 w-4" />
                            {user?.email}
                        </div>
                        {/* Simple logout button would go here in a real app with signout logic */}
                    </div>
                </div>
            </header>
            <main className="flex-1 space-y-4 p-8 pt-6 container">
                <ScenarioList />
            </main>
        </div>
    )
}
