<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class TariffSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Insert default tariffs for credits
        DB::table('tariffs')->insert([
            [
                'name' => 'Стандартный',
                'type' => 'credit',
                'interest_rate' => 12.5,
                'description' => 'Стандартные условия кредитования',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'name' => 'Выгодный',
                'type' => 'credit',
                'interest_rate' => 9.9,
                'description' => 'Сниженная ставка на короткий срок',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'name' => 'Долгосрочный',
                'type' => 'credit',
                'interest_rate' => 15.0,
                'description' => 'Большие суммы на длительный срок',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);

        // Insert default tariffs for credit cards
        DB::table('tariffs')->insert([
            [
                'name' => 'Классическая',
                'type' => 'credit_card',
                'interest_rate' => 19.9,
                'grace_period_days' => 55,
                'description' => 'Беспроцентный период 55 дней',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'name' => 'Золотая',
                'type' => 'credit_card',
                'interest_rate' => 16.9,
                'grace_period_days' => 100,
                'description' => 'Увеличенный беспроцентный период 100 дней',
                'created_at' => now(),
                'updated_at' => now()
            ],
            [
                'name' => 'Платиновая',
                'type' => 'credit_card',
                'interest_rate' => 14.9,
                'grace_period_days' => 120,
                'description' => 'Премиальные условия с периодом 120 дней',
                'created_at' => now(),
                'updated_at' => now()
            ],
        ]);
    }
}