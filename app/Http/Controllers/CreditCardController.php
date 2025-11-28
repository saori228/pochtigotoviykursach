<?php

namespace App\Http\Controllers;

use App\Models\CreditCard;
use App\Models\Tariff;
use App\Models\Operation;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;

class CreditCardController extends Controller
{
    public function apply(Request $request)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        // Check if user is admin
        if ($user->isAdmin()) {
            return back()->with('error', 'Администраторы не могут оформлять кредитные карты');
        }

        $hasCreditCard = $user->creditCard()->whereIn('status', ['pending', 'approved', 'active'])->exists();
        
        if ($hasCreditCard) {
            return back()->with('error', 'У вас уже есть активная заявка или кредитная карта. Вы можете оформить только одну кредитную карту.');
        }

        $request->validate([
            'amount' => 'required|numeric|min:14000|max:1000000',
            'employment_type' => ['required', Rule::in(['employed', 'self_employed', 'entrepreneur'])],
            'company_name' => [
                'required',
                'string',
                'max:255',
            ],
            'monthly_income' => 'required|numeric|min:0',
        ]);

        DB::beginTransaction();
        try {
            $creditCard = CreditCard::create([
                'user_id' => $user->id,
                'tariff_id' => null, // Admin will assign
                'card_number' => null, // Will be generated after approval
                'credit_limit' => $request->amount,
                'available_balance' => 0,
                'debt' => 0,
                'payment_due_date' => null,
                'status' => 'pending',
                'employment_type' => $request->employment_type,
                'company_name' => $request->company_name ?? null,
                'monthly_income' => $request->monthly_income,
            ]);

            Operation::create([
                'user_id' => $user->id,
                'type' => 'credit_card_application',
                'description' => "Заявка на кредитную карту с лимитом {$request->amount} рублей",
                'amount' => $request->amount,
                'status' => 'pending',
                'related_card_id' => $creditCard->id,
            ]);

            // Create notification for admin
            $admin = \App\Models\User::where('role', 'admin')->first();
            if ($admin) {
                Operation::create([
                    'user_id' => $admin->id,
                    'type' => 'notification',
                    'description' => "Новая заявка на кредитную карту от пользователя {$user->name} с лимитом {$request->amount} рублей",
                    'amount' => 0,
                    'status' => 'completed',
                ]);
            }

            DB::commit();

            return redirect()->route('dashboard')->with('success', 'Заявка отправлена! Ожидайте решения администратора.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка при оформлении кредитной карты: ' . $e->getMessage());
        }
    }

    private function generateCardNumber()
    {
        do {
            $cardNumber = '4' . str_pad(rand(0, 999999999999999), 15, '0', STR_PAD_LEFT);
        } while (CreditCard::where('card_number', $cardNumber)->exists());

        return $cardNumber;
    }

    public function show(CreditCard $creditCard)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();

        if ($creditCard->user_id !== $user->id) {
            abort(403, 'Доступ запрещен');
        }

        $creditCard->load(['tariff', 'user']);

        return Inertia::render('CreditCardDetails', [
            'creditCard' => $creditCard,
            'user' => $user,
        ]);
    }

    public function withdraw(Request $request, $cardId)
    {
        /** @var \App\Models\User $user */
        $user = Auth::user();
    
        // Находим карту по ID
        $card = CreditCard::find($cardId);
        
        Log::info('Withdraw request received', [
            'card_id' => $cardId,
            'found_card' => $card ? true : false,
            'user_id' => $user->id,
            'card_user_id' => $card ? $card->user_id : null,
            'request_data' => $request->all()
        ]);
    
        // Проверяем что карта найдена
        if (!$card) {
            Log::warning('Card not found', ['card_id' => $cardId]);
            return back()->with('error', 'Карта не найдена');
        }
    
        // Проверяем доступ
        if ($card->user_id !== $user->id) {
            Log::warning('Access denied for card withdrawal', [
                'card_user_id' => $card->user_id,
                'current_user_id' => $user->id
            ]);
            return back()->with('error', 'Доступ запрещен');
        }
    
        // Проверяем, что карта активна
        if ($card->status !== 'active') {
            Log::warning('Card not active for withdrawal', [
                'card_id' => $card->id,
                'status' => $card->status
            ]);
            return back()->with('error', 'Карта не активна. Текущий статус: ' . $card->status);
        }
    
        $validated = $request->validate([
            'amount' => 'required|numeric|min:0.01',
            'recipient_phone' => ['required', 'regex:/^(\+7\d{10}|7\d{10}|8\d{10}|\d{10})$/'],
            'description' => 'nullable|string|max:255',
        ], [
            'recipient_phone.required' => 'Номер получателя обязателен для перевода.',
            'recipient_phone.regex' => 'Введите номер в формате +7XXXXXXXXXX или 10-11 цифр.',
        ]);
    
        $amount = (float) $validated['amount'];
    
        Log::info('Validation passed', [
            'amount' => $amount,
            'available_balance' => $card->available_balance,
            'credit_limit' => $card->credit_limit,
            'current_debt' => $card->debt
        ]);
    
        // ПРОВЕРКА 1: нельзя перевести больше доступного баланса
        if ($amount > $card->available_balance) {
            Log::warning('Insufficient funds', [
                'amount' => $amount,
                'available_balance' => $card->available_balance
            ]);
            return back()->with('error', 'Недостаточно средств на карте. Доступно: ' . $card->available_balance . ' ₽');
        }
    
        // ПРОВЕРКА 2: после перевода общий долг не должен превышать кредитный лимит
        $potentialDebt = $card->debt + $amount;
        if ($potentialDebt > $card->credit_limit) {
            $maxAvailable = $card->credit_limit - $card->debt;
            Log::warning('Transfer would exceed credit limit', [
                'amount' => $amount,
                'current_debt' => $card->debt,
                'potential_debt' => $potentialDebt,
                'credit_limit' => $card->credit_limit,
                'max_available' => $maxAvailable
            ]);
            return back()->with('error', 'Сумма перевода превышает доступный кредитный лимит. Максимально можно перевести: ' . $maxAvailable . ' ₽');
        }
    
        $normalizedRecipient = $this->normalizeRecipientPhone($validated['recipient_phone']);
    
        if (!$normalizedRecipient) {
            Log::warning('Invalid phone format', [
                'phone' => $validated['recipient_phone']
            ]);
            return back()->with('error', 'Неверный формат номера телефона');
        }
    
        // Загружаем данные тарифа
        $card->loadMissing('tariff');
        $gracePeriodDays = (int) optional($card->tariff)->grace_period_days ?? 30;
    
        DB::beginTransaction();
        try {
            Log::info('Starting withdrawal transaction', [
                'card_id' => $card->id,
                'amount' => $amount,
                'available_before' => $card->available_balance,
                'debt_before' => $card->debt,
                'recipient' => $normalizedRecipient,
            ]);
    
            // Обновляем балансы
            $card->available_balance -= $amount;
            $card->debt += $amount;
            
            // Устанавливаем дату платежа если не установлена
            if (!$card->payment_due_date) {
                $card->payment_due_date = Carbon::now()->addDays($gracePeriodDays);
            }
            
            $card->save();
    
            // Логируем операцию
            $description = $validated['description'] ?? "Перевод с кредитной карты на {$normalizedRecipient}";
    
            Operation::create([
                'user_id' => $user->id,
                'type' => 'credit_transfer',
                'description' => $description,
                'amount' => $amount,
                'status' => 'completed',
                'related_card_id' => $card->id,
                'metadata' => [
                    'recipient_phone' => $normalizedRecipient,
                    'operation_type' => 'withdrawal'
                ],
            ]);
    
            DB::commit();
    
            Log::info('Withdrawal transaction completed successfully', [
                'card_id' => $card->id,
                'available_after' => $card->available_balance,
                'debt_after' => $card->debt,
            ]);
    
            return back()->with('success', 'Перевод успешно выполнен!');
            
        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Withdrawal transaction failed', [
                'card_id' => $card->id,
                'error' => $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ]);
            return back()->with('error', 'Ошибка при выполнении операции: ' . $e->getMessage());
        }
    }

    public function makePayment(Request $request, $cardId)
{
    $user = Auth::user();

    // Находим карту по ID
    $card = CreditCard::find($cardId);

    if (!$card) {
        return back()->with('error', 'Карта не найдена');
    }

    if ($card->user_id !== $user->id) {
        return back()->with('error', 'Доступ запрещен');
    }

    // Проверяем, что карта активна
    if ($card->status !== 'active') {
        return back()->with('error', 'Карта не активна');
    }

    $validated = $request->validate([
        'amount' => 'required|numeric|min:0.01',
        'description' => 'nullable|string|max:255',
    ]);

    $amount = (float) $validated['amount'];

    // ПРОВЕРКА: нельзя погасить больше чем текущий долг
    if ($amount > $card->debt) {
        return back()->with('error', 'Сумма платежа превышает текущий долг. Текущий долг: ' . $card->debt . ' ₽');
    }

    DB::beginTransaction();
    try {
        Log::info('Starting card payment', [
            'card_id' => $card->id,
            'amount' => $amount,
            'debt_before' => $card->debt,
            'available_balance_before' => $card->available_balance,
        ]);

        // Уменьшаем долг на сумму платежа
        $card->debt -= $amount;
        
        // УВЕЛИЧИВАЕМ доступный баланс на сумму платежа
        $card->available_balance += $amount;
        
        // Если долг погашен полностью, сбрасываем дату платежа
        if ($card->debt <= 0) {
            $card->payment_due_date = null;
        }
        
        $card->save();

        // Логируем операцию
        $description = $validated['description'] ?? "Погашение долга по кредитной карте на сумму {$amount} рублей";

        Operation::create([
            'user_id' => $user->id,
            'type' => 'card_payment',
            'description' => $description,
            'amount' => $amount,
            'status' => 'completed',
            'related_card_id' => $card->id,
            'metadata' => [
                'debt_payment' => $amount,
                'available_balance_increase' => $amount
            ],
        ]);

        DB::commit();

        Log::info('Card payment completed successfully', [
            'card_id' => $card->id,
            'debt_after' => $card->debt,
            'available_balance_after' => $card->available_balance,
        ]);

        return back()->with('success', 'Долг успешно погашен! Доступный баланс увеличен.');
        
    } catch (\Exception $e) {
        DB::rollBack();
        Log::error('Credit card payment failed', [
            'card_id' => $card->id,
            'error' => $e->getMessage(),
            'trace' => $e->getTraceAsString()
        ]);
        return back()->with('error', 'Ошибка при проведении платежа: ' . $e->getMessage());
    }
}

    private function normalizeRecipientPhone(?string $rawPhone): ?string
    {
        if (!$rawPhone) {
            return null;
        }

        $digits = preg_replace('/\D+/', '', $rawPhone);

        if (strlen($digits) === 10) {
            $digits = '7' . $digits;
        } elseif (strlen($digits) === 11) {
            if ($digits[0] === '8') {
                $digits = '7' . substr($digits, 1);
            }
        } elseif (strlen($digits) < 10) {
            return null;
        }

        if (strlen($digits) !== 11 || $digits[0] !== '7') {
            return null;
        }

        return '+'.$digits;
    }
}