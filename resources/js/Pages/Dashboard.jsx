import React, { useState } from 'react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Trash2, Plus, Check, Save, X, Pencil } from 'lucide-react';

export default function Dashboard({ auth, goals }) {
    const [editingId, setEditingId] = useState(null);
    const [editValue, setEditValue] = useState('');

    // Jediný useForm pro celou stránku
    const { data, setData, post, patch, reset, processing } = useForm({
        nazev: '',
    });

    // PŘIDÁVÁNÍ NOVÉHO
    const submit = (e) => {
        e.preventDefault();
        post(route('goals.store'), { 
            onSuccess: () => reset(),
            preserveScroll: true 
        });
    };

    // UKLÁDÁNÍ EDITACE
    const saveEdit = (e, id) => {
        e.preventDefault();
        console.log("Odesílám úpravu pro ID:", id, "Nová hodnota:", editValue);
        
        patch(route('goals.update', id), {
            nazev: editValue, 
        }, {
            onSuccess: () => {
                console.log("Uloženo úspěšně!");
                setEditingId(null);
            },
            preserveScroll: true,
        });
    };

    const startEdit = (goal) => {
        setEditingId(goal.id);
        setEditValue(goal.nazev);
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditValue('');
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Můj seznam cílů</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12 bg-gray-50 min-h-screen text-black">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* FORMULÁŘ PŘIDAT */}
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 mb-8">
                        <form onSubmit={submit} className="flex gap-3">
                            <input
                                type="text"
                                value={data.nazev}
                                onChange={(e) => setData('nazev', e.target.value)}
                                placeholder="Co máš v plánu?"
                                className="flex-grow border-2 border-gray-100 p-3 rounded-xl focus:border-orange-400 focus:ring-0 transition-all"
                            />
                            <button type="submit" disabled={processing} className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-xl transition-all flex items-center gap-2 font-bold">
                                <Plus size={20} /> Přidat
                            </button>
                        </form>
                    </div>

                    {/* SEZNAM */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                        <ul className="divide-y divide-gray-100">
                            {(goals || []).map((goal) => (
                                <li key={goal.id} className={`flex justify-between items-center py-4 px-4 ${goal.is_completed ? 'bg-green-50/30' : 'bg-white'}`}>
                                    <div className="flex items-center flex-grow">
                                        
                                       {/* TLAČÍTKO SPLNIT */}
<Link 
    href={route('goals.toggle', goal.id)} 
    method="patch" 
    as="button" 
    preserveScroll 
    className={`mr-4 px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 border
        ${goal.is_completed ? 'bg-green-500 text-white border-green-500' : 'bg-white text-gray-500 border-gray-200 hover:border-orange-400'}`}
>
    {goal.is_completed ? (
        <>
            <Check size={14} /> 
            <span translate="no">Splněno</span> 
        </>
    ) : (
        <>
            <div className="w-2 h-2 rounded-full border border-current" /> 
            <span translate="no">Splnit</span>
        </>
    )}
</Link>

                                        {/* TEXT NEBO EDITACE */}
                                        {editingId === goal.id ? (
                                            <form onSubmit={(e) => saveEdit(e, goal.id)} className="flex-grow flex gap-2">
                                                <input 
                                                    type="text" 
                                                    value={editValue} 
                                                    onChange={(e) => setEditValue(e.target.value)} 
                                                    className="border-2 border-blue-400 p-1 rounded-lg w-full text-black"
                                                    autoFocus
                                                />
                                                <button type="submit" className="text-green-600 p-1"><Save size={20} /></button>
                                                <button type="button" onClick={cancelEdit} className="text-gray-400 p-1"><X size={20} /></button>
                                            </form>
                                        ) : (
                                            <div onClick={() => startEdit(goal)} className="flex flex-col flex-grow cursor-pointer group">
                                                <span className={`text-lg ${goal.is_completed ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                                                    {goal.nazev}
                                                </span>
                                            </div>
                                        )}
                                    </div>

                                    {/* TLAČÍTKA AKCÍ */}
                                    <div className="flex gap-1 ml-2">
                                        <button onClick={() => startEdit(goal)} className="p-2 text-gray-400 hover:text-blue-500 transition-colors">
                                            <Pencil size={18} />
                                        </button>
                                        <Link href={route('goals.destroy', goal.id)} method="delete" as="button" className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                                            <Trash2 size={18} />
                                        </Link>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}