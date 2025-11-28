<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        
        // Admin user
        User::create([
            'name' => 'Admin',
            'first_name' => 'Admin',
            'last_name' => 'Admin',
            'patronymic' => null,
            'email' => 'sasha123no@gmail.com',
            'phone' => '+79001234567',
            'passport_data' => '1234 567890',
            'birth_date' => '1995-01-01',
            'inn' => '123456789012',
            'password' => Hash::make('12345678A'),
            'role' => 'admin', // admin
            'email_verified_at' => now(),
        ]);

        // Regular user 1 - Александр Коротчук
        User::create([
            'name' => 'Александр Коротчук',
            'first_name' => 'Александр',
            'last_name' => 'Коротчук',
            'patronymic' => 'Родионович',
            'email' => 'korotchuk8673@gmail.com',
            'phone' => '+79025441943',
            'passport_data' => '4517 892635',
            'birth_date' => '1995-06-11',
            'inn' => '254412345678',
            'password' => Hash::make('851293271SID'),
            'role' => 'user', // user
            'email_verified_at' => now(),
        ]);

        // Regular user 2 - Никита Курашов
        User::create([
            'name' => 'Никита Курашов',
            'first_name' => 'Никита',
            'last_name' => 'Курашов',
            'patronymic' => 'Александрович',
            'email' => 'kurashovnikita8517@gmail.com',
            'phone' => '+79187654321',
            'passport_data' => '4518 123456',
            'birth_date' => '1990-03-15',
            'inn' => '518123456789',
            'password' => Hash::make('8235918KSJH'),
            'role' => 'user', // user
            'email_verified_at' => now(),
        ]);
        $this->call([
            TariffSeeder::class,
        ]);
    }
}
