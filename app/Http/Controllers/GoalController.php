<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Schema;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Goal;
use Illuminate\Support\Facades\Http;

class GoalController extends Controller
{
    public function index()
    {
        $users = \App\Models\User::all()->map(function ($user) {
            // Kontrola, zda sloupec existuje, aby to nepadlo, pokud jsi ještě nespustila migraci
            if (Schema::hasColumn('users', 'favorite_quote') && !$user->favorite_quote) {
                $quoteId = ($user->id % 100) + 1; 
                $response = Http::get("https://dummyjson.com/quotes/{$quoteId}");
                
                if ($response->successful()) {
                    $user->update([
                        'favorite_quote' => $response->json()['quote'],
                        'quote_fetched_at' => now(),
                    ]);
                }
            }
            return $user;
        });

        return Inertia::render('Dashboard', [
            'users' => $users,
            'goals' => Goal::where('user_id', auth()->id())
                           ->orderBy('is_completed', 'asc')
                           ->orderBy('created_at', 'desc')
                           ->get(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nazev' => 'required|string|max:255',
        ]);

        $request->user()->goals()->create($validated);

        return back();
    }

    public function toggle(Goal $goal)
    {
        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->update([
            'is_completed' => !$goal->is_completed,
        ]);

        return back();
    }

    public function update(Request $request, Goal $goal)
    {
        $validated = $request->validate([
            'nazev' => 'required|string|max:255',
        ]);

        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->update([
            'nazev' => $validated['nazev']
        ]);

        return back();
    }

    public function destroy(Goal $goal)
    {
        if ($goal->user_id !== auth()->id()) { abort(403); }

        $goal->delete();

        return back();
    }
}