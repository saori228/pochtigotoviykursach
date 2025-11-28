<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Credit;
use App\Models\CreditCard;
use App\Models\Tariff;
use App\Models\Operation;
use App\Models\PaymentSchedule;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;
use Inertia\Inertia;

class AdminController extends Controller
{

    public function dashboard()
    {
        $stats = [
            'total_users' => User::where('role', 'user')->count(),
            'total_credits' => Credit::count(),
            'total_credit_cards' => CreditCard::count(),
            'active_credits' => Credit::where('status', 'active')->count(),
            'pending_applications' => Credit::where('status', 'pending')->count() + CreditCard::where('status', 'pending')->count(),
            'total_operations' => Operation::count(),
        ];

        return Inertia::render('Admin/Dashboard', ['stats' => $stats]);
    }

    public function users(Request $request)
    {
        $search = $request->input('search');
        
        $users = User::where('role', 'user')
            ->when($search, function ($query, $search) {
                return $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%")
                      ->orWhere('phone', 'like', "%{$search}%");
                });
            })
            ->with(['credits', 'creditCard', 'operations'])
            ->paginate(10);

        return Inertia::render('Admin/Users', ['users' => $users, 'search' => $search]);
    }

    public function updateUser(Request $request, User $user)
    {
        if ($user->role === 'admin') {
            return back()->with('error', 'Нельзя редактировать администраторов');
        }

        $validated = $request->validate([
            'name' => 'nullable|string|max:255',
            'first_name' => 'required|string|max:255',
            'last_name' => 'required|string|max:255',
            'patronymic' => 'nullable|string|max:255',
            'email' => 'required|email|max:255|unique:users,email,' . $user->id,
            'phone' => 'required|string|max:20',
            'passport_data' => 'nullable|string|max:255',
            'birth_date' => 'nullable|date',
            'inn' => 'nullable|string|max:12',
        ]);

        $user->fill([
            'first_name' => $validated['first_name'],
            'last_name' => $validated['last_name'],
            'patronymic' => $validated['patronymic'] ?? null,
            'email' => $validated['email'],
            'phone' => $validated['phone'],
            'passport_data' => $validated['passport_data'] ?? null,
            'birth_date' => $validated['birth_date'] ?? null,
            'inn' => $validated['inn'] ?? null,
        ]);

        $user->name = $validated['name']
            ?? trim(collect([
                $validated['last_name'],
                $validated['first_name'],
                $validated['patronymic'] ?? null,
            ])->filter()->implode(' '));

        $user->save();

        return back()->with('success', 'Пользователь обновлен');
    }

    public function deleteUser(User $user)
    {
        if ($user->role === 'admin') {
            return back()->with('error', 'Нельзя удалять администраторов');
        }

        $user->delete();

        return back()->with('success', 'Пользователь удален');
    }

    public function tariffs()
    {
        $tariffs = Tariff::paginate(10);

        return Inertia::render('Admin/Tariffs', ['tariffs' => $tariffs]);
    }

    public function createTariff(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'type' => 'required|in:credit,credit_card',
            'interest_rate' => 'required|numeric|min:0',
            'grace_period_days' => 'nullable|integer|min:0|max:365',
            'description' => 'nullable|string',
        ]);

        $normalized = $this->normalizeTariffPayload($validated);

        Tariff::create($normalized);

        return back()->with('success', 'Тариф создан');
    }

    public function updateTariff(Request $request, Tariff $tariff)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'interest_rate' => 'required|numeric|min:0',
            'grace_period_days' => 'nullable|integer|min:0|max:365',
            'description' => 'nullable|string',
        ]);

        $payload = $this->normalizeTariffPayload(array_merge($validated, ['type' => $tariff->type]));

        $tariff->update($payload);

        return back()->with('success', 'Тариф обновлен');
    }

    protected function normalizeTariffPayload(array $data): array
    {
        $isCredit = $data['type'] === 'credit';

        return [
            'name' => $data['name'],
            'type' => $data['type'],
            'interest_rate' => $data['interest_rate'],
            'grace_period_days' => $isCredit ? null : ($data['grace_period_days'] ?? 0),
            'max_term_months' => $isCredit ? 84 : null,
            'min_amount' => $isCredit ? 50000 : 14000,
            'max_amount' => $isCredit ? 5000000 : 1000000,
            'description' => $data['description'] ?? null,
        ];
    }

    public function deleteTariff(Tariff $tariff)
    {
        $tariff->delete();

        return back()->with('success', 'Тариф удален');
    }

    public function applications(Request $request)
    {
        $search = $request->input('search');
        
        $credits = Credit::where('status', 'pending')
            ->latest()
            ->when($search, function ($query, $search) {
                return $query->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->with(['user', 'tariff'])
            ->paginate(10, ['*'], 'credits_page');

        $creditCards = CreditCard::where('status', 'pending')
            ->latest()
            ->when($search, function ($query, $search) {
                return $query->whereHas('user', function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                      ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->with(['user', 'tariff'])
            ->paginate(10, ['*'], 'cards_page');

        $creditTariffs = Tariff::where('type', 'credit')->get();
        $cardTariffs = Tariff::where('type', 'credit_card')->get();

        return Inertia::render('Admin/Applications', [
            'credits' => $credits,
            'creditCards' => $creditCards,
            'creditTariffs' => $creditTariffs,
            'cardTariffs' => $cardTariffs,
            'search' => $search,
        ]);
    }

    public function approveCredit(Request $request, Credit $credit)
    {
        if ($credit->status !== 'pending') {
            return back()->with('error', 'Заявка не может быть одобрена');
        }

        $request->validate([
            'tariff_id' => 'required|exists:tariffs,id',
            'term_months' => 'required|integer|min:3|max:84',
            'amount' => 'required|numeric|min:10000',
        ]);

        $tariff = Tariff::findOrFail($request->tariff_id);

        DB::beginTransaction();
        try {
            // Calculate monthly payment
            $amount = $request->amount;
            $termMonths = $request->term_months;
            $monthlyRate = $tariff->interest_rate / 100 / 12;
            $monthlyPayment = $amount * ($monthlyRate * pow(1 + $monthlyRate, $termMonths)) / 
                             (pow(1 + $monthlyRate, $termMonths) - 1);

            $credit->update([
                'tariff_id' => $tariff->id,
                'amount' => $amount,
                'remaining_amount' => $amount,
                'term_months' => $termMonths,
                'monthly_payment' => round($monthlyPayment, 2),
                'next_payment_date' => Carbon::now()->addMonth(),
                'status' => 'active',
            ]);

            // Generate payment schedule
            $this->generatePaymentSchedule($credit, $tariff);

            // Update operation status
            Operation::where('related_credit_id', $credit->id)
                ->where('type', 'credit_application')
                ->update(['status' => 'completed']);

            Operation::create([
                'user_id' => $credit->user_id,
                'type' => 'notification',
                'description' => "Ваша заявка на кредит одобрена! Сумма: {$amount} руб., срок: {$termMonths} мес.",
                'amount' => 0,
                'status' => 'completed',
            ]);

            DB::commit();

            return back()->with('success', 'Кредит одобрен');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка при одобрении кредита: ' . $e->getMessage());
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

    public function rejectCredit(Credit $credit)
    {
        if ($credit->status !== 'pending') {
            return back()->with('error', 'Заявка не может быть отклонена');
        }

        DB::beginTransaction();
        try {
            $credit->update(['status' => 'rejected']);

            // Update operation status
            Operation::where('related_credit_id', $credit->id)
                ->where('type', 'credit_application')
                ->update(['status' => 'rejected']);

            Operation::create([
                'user_id' => $credit->user_id,
                'type' => 'notification',
                'description' => "К сожалению, ваша заявка на кредит отклонена.",
                'amount' => 0,
                'status' => 'completed',
            ]);

            DB::commit();

            return back()->with('success', 'Кредит отклонен');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка: ' . $e->getMessage());
        }
    }

    public function approveCreditCard(Request $request, CreditCard $creditCard)
    {
        if ($creditCard->status !== 'pending') {
            return back()->with('error', 'Заявка не может быть одобрена');
        }

        $request->validate([
            'tariff_id' => 'required|exists:tariffs,id',
            'credit_limit' => 'required|numeric|min:10000',
        ]);

        $tariff = Tariff::findOrFail($request->tariff_id);

        DB::beginTransaction();
        try {
            // Generate card number and CVV
            $cardNumber = $this->generateCardNumber();
            $cvvCode = str_pad(rand(0, 999), 3, '0', STR_PAD_LEFT);

            $creditCard->update([
                'tariff_id' => $tariff->id,
                'card_number' => $cardNumber,
                'cvv_code' => $cvvCode,
                'credit_limit' => $request->credit_limit,
                'available_balance' => $request->credit_limit,
                'status' => 'active',
            ]);

            // Update operation status
            Operation::where('related_card_id', $creditCard->id)
                ->where('type', 'credit_card_application')
                ->update(['status' => 'completed']);

            Operation::create([
                'user_id' => $creditCard->user_id,
                'type' => 'notification',
                'description' => "Ваша заявка на кредитную карту одобрена! Лимит: {$request->credit_limit} руб.",
                'amount' => 0,
                'status' => 'completed',
            ]);

            DB::commit();

            return back()->with('success', 'Кредитная карта одобрена');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка при одобрении карты: ' . $e->getMessage());
        }
    }

    private function generateCardNumber()
    {
        do {
            $cardNumber = '4' . str_pad(rand(0, 999999999999999), 15, '0', STR_PAD_LEFT);
        } while (CreditCard::where('card_number', $cardNumber)->exists());

        return $cardNumber;
    }

    public function rejectCreditCard(CreditCard $creditCard)
    {
        if ($creditCard->status !== 'pending') {
            return back()->with('error', 'Заявка не может быть отклонена');
        }

        DB::beginTransaction();
        try {
            $creditCard->update(['status' => 'rejected']);

            // Update operation status
            Operation::where('related_card_id', $creditCard->id)
                ->where('type', 'credit_card_application')
                ->update(['status' => 'rejected']);

            Operation::create([
                'user_id' => $creditCard->user_id,
                'type' => 'notification',
                'description' => "К сожалению, ваша заявка на кредитную карту отклонена.",
                'amount' => 0,
                'status' => 'completed',
            ]);

            DB::commit();

            return back()->with('success', 'Кредитная карта отклонена');
        } catch (\Exception $e) {
            DB::rollBack();
            return back()->with('error', 'Ошибка: ' . $e->getMessage());
        }
    }
}
