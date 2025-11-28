<?php

namespace App\Http\Controllers;

use App\Models\Credit;
use App\Models\CreditCard;
use App\Models\Operation;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Log;

class DashboardController extends Controller
{
    public function index()
    {
        $user = auth()->user();
        
        // ОТЛАДКА - логируем данные пользователя
        Log::info('Dashboard accessed', [
            'user_id' => $user->id,
            'user_name' => $user->name
        ]);

        $user->load([
            'credits' => function ($query) {
                $query->where('status', 'active')->with('tariff');
            },
            'creditCard' => function ($query) {
                $query->where('status', 'active')->with('tariff');
            },
            'operations' => function ($query) {
                $query->latest()->limit(10);
            }
        ]);

        // Get active credit with payment schedule
        $credit = $user->credits()->where('status', 'active')->with('paymentSchedules')->first();

        // ИСПРАВЛЕНИЕ: Проверяем все возможные статусы карты
        $creditCard = $user->creditCard()
            ->whereIn('status', ['active', 'approved']) // включаем approved на случай если карта одобрена но не active
            ->with('tariff')
            ->first();

        // ОТЛАДКА - логируем найденные продукты
        Log::info('User products found', [
            'user_id' => $user->id,
            'has_credit' => $credit ? true : false,
            'has_credit_card' => $creditCard ? true : false,
            'credit_card_id' => $creditCard ? $creditCard->id : null,
            'credit_card_status' => $creditCard ? $creditCard->status : 'not_found'
        ]);

        $nextPayment = null;
        if ($credit) {
            $nextPayment = $credit->paymentSchedules()
                ->where('is_paid', false)
                ->orderBy('payment_date')
                ->first();
        }

        $totalCreditAmount = Credit::where('user_id', $user->id)->sum('amount');
        $latestCredit = Credit::where('user_id', $user->id)->latest()->first();

        $alreadyTransferred = Operation::where('user_id', $user->id)
            ->where('type', 'credit_transfer')
            ->sum('amount');

        $creditTransferableAmount = max(0, $totalCreditAmount - $alreadyTransferred);

        return Inertia::render('Dashboard', [
            'user' => $user,
            'credit' => $credit,
            'creditCard' => $creditCard,
            'creditTransferableAmount' => $creditTransferableAmount,
            'creditTransferTargetId' => $latestCredit?->id,
            'nextPayment' => $nextPayment,
            'operations' => $user->operations,
        ]);
    }

    public function updateProfile(Request $request)
    {
        $user = auth()->user();

        $validated = $request->validate([
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'patronymic' => 'nullable|string|max:255',
            'phone' => ['required', 'string', 'regex:/^\+7[0-9]{10}$/', 'unique:users,phone,' . $user->id],
            'passport_data' => ['required', 'string', 'regex:/^[0-9]{4}\s[0-9]{6}$/'],
            'birth_date' => 'required|date|before:today',
            'inn' => ['nullable', 'string', 'regex:/^[0-9]{12}$/'],
        ], [
            'phone.regex' => 'Номер телефона должен быть в формате +7XXXXXXXXXX (11 цифр)',
            'passport_data.required' => 'Паспортные данные обязательны для заполнения',
            'passport_data.regex' => 'Паспортные данные должны быть в формате XXXX XXXXXX',
            'inn.regex' => 'ИНН должен содержать 12 цифр',
            'birth_date.required' => 'Дата рождения обязательна для заполнения',
        ]);

        $user->fill([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'patronymic' => $validated['patronymic'] ?? null,
            'phone' => $validated['phone'],
            'passport_data' => $validated['passport_data'] ?? null,
            'birth_date' => $validated['birth_date'] ?? null,
            'inn' => $validated['inn'] ?? null,
        ]);

        $user->name = trim(collect([
            $validated['last_name'],
            $validated['first_name'],
            $validated['patronymic'] ?? null,
        ])->filter()->implode(' '));

        $user->save();

        return back()->with('success', 'Профиль успешно обновлен');
    }
}