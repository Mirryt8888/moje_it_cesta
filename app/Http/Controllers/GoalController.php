<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Goal;

class GoalController extends Controller
{
    // 1. Zobrazení seznamu
    public function index()
    {
        return Inertia::render('Dashboard', [
            'goals' => auth()->user()->goals()
                ->orderBy('is_completed', 'asc') 
                ->latest()                       
                ->get(),
        ]);
    }

    // 2. Přidání nového cíle
    public function store(Request $request)
    {
        $request->validate([
            'nazev' => 'required|string|max:255',
        ]);

        auth()->user()->goals()->create([
            'nazev' => $request->nazev,
            'is_completed' => false,
        ]);

        return back();
    }

    // 3. Přepnutí hotovo / nehotovo
    public function toggle(Goal $goal)
    {
        // Kontrola vlastnictví
        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->update([
            'is_completed' => !$goal->is_completed
        ]);

        return back();
    }

    // 4. Aktualizace názvu (Editace)
    public function update(Request $request, Goal $goal)
    {
        $validated = $request->validate([
            'nazev' => 'required|string|max:255',
        ]);

        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->forceFill([
            'nazev' => $validated['nazev']
        ])->save();

        return back();
    }

    // 5. Smazání cíle
    public function destroy(Goal $goal)
    {
        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->delete();

        return back();
    }
}