<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\CreditController;
use App\Http\Controllers\CreditCardController;
use App\Http\Controllers\OperationController;
use App\Http\Controllers\AiChatController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\ApplicationController;
use App\Http\Controllers\AdminController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Home');
})->name('home');

Route::get('/credits', function () {
    return Inertia::render('Credits');
})->name('credits');

Route::get('/conditions', function () {
    return Inertia::render('Conditions');
})->name('conditions');

Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

Route::get('/faq', function () {
    return Inertia::render('FAQ');
})->name('faq');

Route::middleware(['auth', 'verified'])->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::put('/dashboard/profile', [DashboardController::class, 'updateProfile'])->name('dashboard.update-profile');
    
    Route::get('/apply/credit', function () {
        $tariffs = \App\Models\Tariff::where('type', 'credit')->get();
        return Inertia::render('CreditApplicationPage', ['tariffs' => $tariffs, 'type' => 'credit']);
    })->name('apply.credit');
    
    Route::get('/apply/credit-card', function () {
        $tariffs = \App\Models\Tariff::where('type', 'credit_card')->get();
        return Inertia::render('CreditApplicationPage', ['tariffs' => $tariffs, 'type' => 'credit_card']);
    })->name('apply.credit-card');
    
    // Application page
    Route::get('/application', [ApplicationController::class, 'index'])->name('application');
    
    // Credit operations
    Route::post('/credits/apply', [CreditController::class, 'apply'])->name('credits.apply');
    Route::post('/credits/{credit}/payment', [CreditController::class, 'makePayment'])->name('credits.payment');
    Route::post('/credits/{credit}/transfer', [CreditController::class, 'transfer'])->name('credits.transfer');
    Route::get('/credits/{credit}/schedule', [CreditController::class, 'schedule'])->name('credits.schedule');
    Route::get('/credits/{credit}', [CreditController::class, 'show'])->name('credits.details');
    
    // Credit card operations
    Route::post('/credit-cards/apply', [CreditCardController::class, 'apply'])->name('credit-cards.apply');
    Route::post('/credit-cards/{creditCard}/withdraw', [CreditCardController::class, 'withdraw'])->name('credit-cards.withdraw');
    Route::post('/credit-cards/{creditCard}/payment', [CreditCardController::class, 'makePayment'])->name('credit-cards.payment');
    Route::get('/credit-cards/{creditCard}', [CreditCardController::class, 'show'])->name('credit-cards.details');
    
    // Operations
    Route::get('/operations', [OperationController::class, 'index'])->name('operations.index');
    Route::get('/operations/export', [OperationController::class, 'export'])->name('operations.export');
    Route::post('/operations/transfer', [OperationController::class, 'transfer'])->name('operations.transfer');
    Route::post('/operations/topup', [OperationController::class, 'topup'])->name('operations.topup');
    
    // AI Chat routes
    Route::post('/ai-chat/session', [AiChatController::class, 'createSession'])->name('ai-chat.session');
    Route::post('/ai-chat/message', [AiChatController::class, 'sendMessage'])->name('ai-chat.message');
    Route::delete('/ai-chat/sessions/{id}', [AiChatController::class, 'deleteSession'])->name('ai-chat.session.delete');
    Route::get('/ai-chat/sessions', [AiChatController::class, 'getSessions'])->name('ai-chat.sessions');
    Route::get('/ai-chat/sessions/{id}', [AiChatController::class, 'getSession'])->name('ai-chat.session.show');
    
    Route::middleware('admin')->prefix('admin')->name('admin.')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard'])->name('dashboard');
        Route::get('/users', [AdminController::class, 'users'])->name('users');
        Route::put('/users/{user}', [AdminController::class, 'updateUser'])->name('users.update');
        Route::delete('/users/{user}', [AdminController::class, 'deleteUser'])->name('users.delete');
        Route::get('/tariffs', [AdminController::class, 'tariffs'])->name('tariffs');
        Route::post('/tariffs', [AdminController::class, 'createTariff'])->name('tariffs.create');
        Route::put('/tariffs/{tariff}', [AdminController::class, 'updateTariff'])->name('tariffs.update');
        Route::delete('/tariffs/{tariff}', [AdminController::class, 'deleteTariff'])->name('tariffs.delete');
        Route::get('/applications', [AdminController::class, 'applications'])->name('applications');
        Route::post('/credits/{credit}/approve', [AdminController::class, 'approveCredit'])->name('credits.approve');
        Route::post('/credits/{credit}/reject', [AdminController::class, 'rejectCredit'])->name('credits.reject');
        Route::post('/credit-cards/{creditCard}/approve', [AdminController::class, 'approveCreditCard'])->name('credit-cards.approve');
        Route::post('/credit-cards/{creditCard}/reject', [AdminController::class, 'rejectCreditCard'])->name('credit-cards.reject');
    });
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
