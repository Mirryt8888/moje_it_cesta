<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\GoalController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Models\Goal;

// 1. Úvodní stránka
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'goals' => Goal::all(),
    ]);
});

// 2. Hlavní část aplikace (chráněná heslem)
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Zobrazení dashboardu (volá metodu index v Controlleru)
    Route::get('/dashboard', [GoalController::class, 'index'])->name('dashboard');

    // Akce s úkoly - Všechno směřujeme do GoalControlleru
    Route::post('/goals', [GoalController::class, 'store'])->name('goals.store');
    Route::patch('/goals/{goal}/toggle', [GoalController::class, 'toggle'])->name('goals.toggle');
    Route::patch('/goals/{goal}', [GoalController::class, 'update'])->name('goals.update');
    Route::delete('/goals/{goal}', [GoalController::class, 'destroy'])->name('goals.destroy');
});

// 3. Profil uživatele
Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';