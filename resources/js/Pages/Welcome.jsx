import { Head, Link, useForm, router } from '@inertiajs/react';

export default function Welcome({ auth, goals = [], serverTime}) {
    const { data, setData, post, processing } = useForm({
        nazev: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('goals.store'), {
            onSuccess: () => setData('nazev', ''),
        });
    };

    return (
        <div style={{ padding: '20px', fontFamily: 'sans-serif', background: '#f0f0f0', minHeight: '100vh', color: 'black' }}>
            <Head title="Moje It Cesta" />
            
            <h1>🦁 Můj lví projekt</h1>

            {/* Test přihlášení */}
            <nav style={{ marginBottom: '20px' }}>
                {auth?.user ? (
                    <b>Přihlášen jako: {auth.user.name}</b>
                ) : (
                    <div>
                        <Link href="/login">Přihlásit</Link> | <Link href="/register">Registrace</Link>
                    </div>
                )}
            </nav>

            {/* Formulář */}
            <form onSubmit={submit} style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    value={data.nazev} 
                    onChange={e => setData('nazev', e.target.value)} 
                    placeholder="Nový cíl..."
                    style={{ padding: '8px', marginRight: '10px' }}
                />
                <button type="submit" disabled={processing} style={{ padding: '8px 15px' }}>
                    {processing ? 'Přidávám...' : 'Přidat'}
                </button>
            </form>

            {/* Seznam úkolů */}
            <div style={{ background: 'white', padding: '15px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
                <h2>Seznam úkolů:</h2>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                    {goals && goals.map((goal) => (
                        <li key={goal.id} style={{ padding: '10px 0', borderBottom: '1px solid #eee', display: 'flex', justifyContent: 'space-between' }}>
                            <span>{goal.nazev}</span>
                            
                            <Link
                                href={`/goals/${goal.id}`}
                                method="delete"
                                as="button"
                                style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                            >
                                [Smazat]
                            </Link>
                        </li>
                    ))}
                </ul>
                <p>Čas na serveru: {serverTime}</p>
                {(!goals || goals.length === 0) && <p style={{ color: 'gray' }}>Zatím žádné cíle.</p>}
            </div>
        </div>
    );
}
