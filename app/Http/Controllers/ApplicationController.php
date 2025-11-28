<?php

namespace App\Http\Controllers;

use App\Models\Tariff;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ApplicationController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        
        // Check if user already has a credit or credit card
        $activeStatuses = ['pending', 'approved', 'active'];

        $hasCredit = $user->credits()->whereIn('status', $activeStatuses)->exists();
        $hasCreditCard = $user->creditCard()->whereIn('status', $activeStatuses)->exists();
        
        // Get tariffs
        $creditTariffs = Tariff::where('type', 'credit')->get();
        $cardTariffs = Tariff::where('type', 'credit_card')->get();
        
        return Inertia::render('Application', [
            'creditTariffs' => $creditTariffs,
            'cardTariffs' => $cardTariffs,
            'hasCredit' => $hasCredit,
            'hasCreditCard' => $hasCreditCard,
        ]);
    }
}
