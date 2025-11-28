<?php

namespace Tests\Feature;

use App\Models\CreditCard;
use App\Models\Tariff;
use App\Models\User;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Tests\TestCase;

class CreditCardTest extends TestCase
{
    use DatabaseTransactions;

    protected $user;
    protected $tariff;
    protected $creditCard;

    protected function setUp(): void
    {
        parent::setUp();

        // Создаем пользователя без фабрики
        $this->user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
        ]);

        // Создаем тариф без фабрики
        $this->tariff = Tariff::create([
            'name' => 'Test Tariff',
            'type' => 'credit_card',
            'min_amount' => 1000,
            'max_amount' => 100000,
            'annual_interest_rate' => 15,
            'term' => 12,
            'grace_period_days' => 30,
        ]);

        // Создаем кредитную карту без фабрики
        $this->creditCard = CreditCard::create([
            'user_id' => $this->user->id,
            'tariff_id' => $this->tariff->id,
            'card_number' => '4111111111111111',
            'credit_limit' => 50000.00,
            'available_balance' => 50000.00,
            'debt' => 0.00,
            'status' => 'active',
            'employment_type' => 'employed',
            'company_name' => 'Test Company',
            'monthly_income' => 50000.00,
        ]);

        $this->actingAs($this->user);
    }

    /**
     * Тест 1: Проверка перевода (снятие средств с кредитной карты)
     */
    public function test_withdraw_money_from_credit_card()
    {
        // Переводим 10000 с кредитной карты
        $response = $this->post("/credit-cards/{$this->creditCard->id}/withdraw", [
            'amount' => 10000.00,
            'recipient_phone' => '79123456789',
            'description' => 'Тестовый перевод',
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();
        
        // Проверяем, что баланс уменьшился, а долг увеличился
        $this->creditCard->refresh();
        $this->assertEquals(40000.00, $this->creditCard->available_balance);
        $this->assertEquals(10000.00, $this->creditCard->debt);
        
        // Проверяем, что создалась операция
        $this->assertDatabaseHas('operations', [
            'user_id' => $this->user->id,
            'type' => 'credit_transfer',
            'amount' => 10000.00,
            'status' => 'completed',
            'related_card_id' => $this->creditCard->id,
        ]);
    }

    /**
     * Тест 2: Проверка пополнения (погашение долга по кредитной карте)
     */
    public function test_make_payment_to_credit_card()
    {
        // Сначала создаем долг
        $this->creditCard->update([
            'available_balance' => 30000.00,
            'debt' => 20000.00,
        ]);

        // Погашаем часть долга
        $response = $this->post("/credit-cards/{$this->creditCard->id}/payment", [
            'amount' => 15000.00,
        ]);

        $response->assertSessionHasNoErrors();
        $response->assertRedirect();

        // Проверяем, что долг уменьшился, а доступный баланс увеличился
        $this->creditCard->refresh();
        $this->assertEquals(45000.00, $this->creditCard->available_balance);
        $this->assertEquals(5000.00, $this->creditCard->debt);
        
        // Проверяем, что создалась операция пополнения
        $this->assertDatabaseHas('operations', [
            'user_id' => $this->user->id,
            'type' => 'card_topup',
            'amount' => 15000.00,
            'status' => 'completed',
            'related_card_id' => $this->creditCard->id,
        ]);
    }

    /**
     * Тест 3: Проверка безопасности (пользователь не может работать с чужой картой)
     */
    public function test_user_cannot_access_another_users_card()
    {
        // Создаем другого пользователя
        $anotherUser = User::create([
            'name' => 'Другой пользователь',
            'email' => 'another@example.com',
            'password' => bcrypt('password'),
            'phone' => '+79001234567',
        ]);

        // Пытаемся сделать перевод с чужой карты
        $response = $this->actingAs($anotherUser)
            ->post("/credit-cards/{$this->creditCard->id}/withdraw", [
                'amount' => 5000.00,
                'recipient_phone' => '79123456789',
            ]);

        $response->assertRedirect();
        
        // Проверяем, что карта не изменилась
        $this->creditCard->refresh();
        $this->assertEquals(50000.00, $this->creditCard->available_balance);
        $this->assertEquals(0.00, $this->creditCard->debt);
    }
}