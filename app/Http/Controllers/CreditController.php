<?php

namespace App\Http\Controllers;

use App\Models\Credit;
use App\Models\Tariff;
use App\Models\Operation;
use App\Models\PaymentSchedule;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class CreditController extends Controller
{
    public function apply(Request $request)
    {
        $user = Auth::user();

        
        if ($user->isAdmin()) {
            return back()->with('error', 'Администраторы не могут оформлять кредиты');
        }

        $hasCredit = $user->credits()->whereIn('status', ['pending', 'approved', 'active'])->exists();
        
        if ($hasCredit) {
            return back()->with('error', 'У вас уже есть активная заявка или кредит. Вы можете оформить только один кредит.');
        }

        $request->validate([
            'amount' => 'required|numeric|min:50000|max:5000000',
            'requested_term_months' => 'required|integer|min:3|max:84',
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
            $credit = Credit::create([
                'user_id' => $user->id,
                'tariff_id' => null, 
                'amount' => $request->amount,
                'remaining_amount' => $request->amount,
                'term_months' => null, 
                'monthly_payment' => null, 
                'next_payment_date' => null,
                'status' => 'pending',
                'employment_type' => $request->employment_type,
                'company_name' => $request->company_name ?? null,
                'monthly_income' => $request->monthly_income,
                'requested_term_months' => $request->requested_term_months,
            ]);

            Operation::create([
                'user_id' => $user->id,
                'type' => 'credit_application',
                'description' => "Заявка на кредит наличными на сумму {$request->amount} рублей",
                'amount' => $request->amount,
                'status' => 'pending',
                'related_credit_id' => $credit->id,
            ]);

            // Create notification for admin
            $admin = \App\Models\User::where('role', 'admin')->first();
            if ($admin) {
                Operation::create([
                    'user_id' => $admin->id,
                    'type' => 'notification',
                    'description' => "Новая заявка на кредит от пользователя {$user->name} на сумму {$request->amount} рублей",
                    'amount' => 0,
                    'status' => 'completed',
                ]);
            }

            DB::commit();

            return redirect()->route('dashboard')->with('success', 'Заявка отправлена! Ожидайте решения администратора.');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка при оформлении кредита: ' . $e->getMessage());
        }
    }

    private function generatePaymentSchedule(Credit $credit, Tariff $tariff)
    {
        $remainingBalance = $credit->amount;
        $monthlyRate = $tariff->interest_rate / 100 / 12;
        $paymentDate = Carbon::now()->addMonth();

        for ($i = 1; $i <= $credit->term_months; $i++) {
            $interestAmount = $remainingBalance * $monthlyRate;
            $principalAmount = $credit->monthly_payment - $interestAmount;
            $remainingBalance -= $principalAmount;

            PaymentSchedule::create([
                'credit_id' => $credit->id,
                'payment_number' => $i,
                'payment_date' => $paymentDate->copy(),
                'payment_amount' => $credit->monthly_payment,
                'principal_amount' => round($principalAmount, 2),
                'interest_amount' => round($interestAmount, 2),
                'remaining_balance' => round(max(0, $remainingBalance), 2),
                'is_paid' => false,
            ]);

            $paymentDate->addMonth();
        }
    }

    public function makePayment(Request $request, Credit $credit)
    {
        $user = Auth::user();

        if ($credit->user_id !== $user->id) {
            return back()->with('error', 'Доступ запрещен');
        }

        $request->validate([
            'amount' => 'required|numeric|min:0.01',
        ]);

        $amount = $request->amount;

        if ($amount > $credit->remaining_amount) {
            $amount = $credit->remaining_amount;
        }

        DB::beginTransaction();
        try {
            
            $credit->remaining_amount -= $amount;
            
            if ($credit->remaining_amount <= 0) {
                $credit->status = 'closed';
                $credit->remaining_amount = 0;
            }
            
            $credit->save();

            
            $unpaidSchedules = $credit->paymentSchedules()
                ->where('is_paid', false)
                ->orderBy('payment_date')
                ->get();

            $remainingAmount = $amount;
            foreach ($unpaidSchedules as $schedule) {
                if ($remainingAmount >= $schedule->payment_amount) {
                    $schedule->is_paid = true;
                    $schedule->paid_date = now();
                    $schedule->save();
                    $remainingAmount -= $schedule->payment_amount;
                } else {
                    break;
                }
            }

            
            Operation::create([
                'user_id' => $user->id,
                'type' => 'credit_payment',
                'description' => "Погашение кредита на сумму {$amount} рублей",
                'amount' => $amount,
                'status' => 'completed',
                'related_credit_id' => $credit->id,
            ]);

            DB::commit();

            return back()->with('success', 'Платеж успешно проведен');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка при проведении платежа');
        }
    }

    public function transfer(Request $request, Credit $credit)
    {
        $user = Auth::user();

        if ($credit->user_id !== $user->id) {
            return back()->with('error', 'Доступ запрещен');
        }

        $validated = $request->validate([
            'amount' => 'required|numeric|min:0.01',
            'recipient_phone' => ['required', 'regex:/^(\+7\d{10}|7\d{10}|8\d{10}|\d{10})$/'],
            'description' => 'nullable|string|max:255',
        ], [
            'recipient_phone.regex' => 'Введите номер в формате +7XXXXXXXXXX или 10-11 цифр.',
        ]);

        $totalCreditAmount = Credit::where('user_id', $user->id)->sum('amount');
        $alreadyTransferred = Operation::where('user_id', $user->id)
            ->where('type', 'credit_transfer')
            ->sum('amount');

        $available = max(0, $totalCreditAmount - $alreadyTransferred);

        if ($available <= 0) {
            return back()->withErrors([
                'amount' => 'Лимит по кредитам полностью использован',
            ]);
        }

        if ($request->amount > $available) {
            return back()->withErrors([
                'amount' => "Доступно к переводу не более {$available} рублей",
            ]);
        }

        $normalizedRecipient = $this->normalizeRecipientPhone($validated['recipient_phone']);

        Operation::create([
            'user_id' => $user->id,
            'type' => 'credit_transfer',
            'description' => $validated['description']
                ? $validated['description']
                : "Перевод с кредита на номер {$normalizedRecipient}",
            'amount' => $validated['amount'],
            'status' => 'completed',
            'related_credit_id' => $credit->id,
            'metadata' => [
                'recipient_phone' => $normalizedRecipient,
            ],
        ]);

        return back()->with('success', 'Перевод успешно выполнен');
    }

    public function show(Credit $credit)
    {
        $user = Auth::user();

        if ($credit->user_id !== $user->id) {
            abort(403, 'Доступ запрещен');
        }

        $credit->load(['tariff', 'paymentSchedules']);

        return Inertia::render('CreditDetails', [
            'credit' => $credit,
        ]);
    }

    public function schedule(Credit $credit)
    {
        $user = Auth::user();

        if ($credit->user_id !== $user->id) {
            abort(403, 'Доступ запрещен');
        }

        $credit->load(['tariff', 'paymentSchedules' => function ($query) {
            $query->orderBy('payment_number');
        }]);

        return Inertia::render('PaymentSchedule', [
            'credit' => $credit,
        ]);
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

        if ($digits[0] !== '7') {
            return null;
        }

        return '+'.$digits;
    }
}
