import { supabase } from '@/lib/supabase'

export const revalidate = 0 // Disable cache to see fresh data

export default async function DashboardPage() {
    const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        return (
            <div className="p-8">
                <h1 className="text-2xl font-bold text-red-600">Error</h1>
                <p className="mt-2 text-gray-700">{error.message}</p>
                <p className="mt-4 text-sm text-gray-500">
                    Asegúrate de haber creado la tabla `profiles` en Supabase y configurado el RLS.
                </p>
            </div>
        )
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <header className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-600">Perfiles de usuario registrados en Baseline</p>
                </div>
                <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
                    {profiles?.length || 0} Usuarios
                </div>
            </header>

            <div className="bg-white shadow overflow-hidden sm:rounded-md border border-gray-200">
                <ul className="divide-y divide-gray-200">
                    {profiles && profiles.length > 0 ? (
                        profiles.map((profile) => (
                            <li key={profile.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                                <div className="flex items-center justify-between">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-900">{profile.email || 'Sin email'}</span>
                                        <span className="text-xs text-gray-500">ID: {profile.id}</span>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs text-gray-400 block">Registrado el</span>
                                        <span className="text-sm text-gray-600">
                                            {new Date(profile.created_at).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </li>
                        ))
                    ) : (
                        <li className="px-6 py-12 text-center text-gray-500 italic">
                            No hay perfiles disponibles todavía.
                        </li>
                    )}
                </ul>
            </div>
        </div>
    )
}
