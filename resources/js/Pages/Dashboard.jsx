import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth, users, goals }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Můj IT Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* SEKCE S KARTAMI UŽIVATELŮ (ÚKOL OD ADAMA) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                        {users && users.map(user => (
                            <div key={user.id} className="bg-white p-4 rounded-xl shadow-md border border-gray-200">
                                <h3 className="font-bold text-lg">{user.name}</h3>
                                <p className="text-sm text-gray-600">
                                    Poslední přihlášení: {user.last_login_at ? new Date(user.last_login_at).toLocaleString() : 'Nikdy'}
                                </p>
                                <p className="text-sm font-semibold">
                                    Aktivní: {user.is_active ? <span className="text-green-600">ANO</span> : <span className="text-red-600">NE</span>}
                                </p>
                                <div className="mt-4 p-3 bg-gray-50 rounded-lg italic border-l-4 border-orange-400">
                                    "{user.favorite_quote}"
                                </div>
                                <p className="text-[10px] text-gray-400 mt-2">
                                    Staženo z DB: {new Date(user.quote_fetched_at).toLocaleTimeString()}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}